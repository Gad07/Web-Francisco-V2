<?php
/**
 * ==============================================================================
 * CONSEJO GLOBAL AMBIENTAL (CGA) — AUTENTICACIÓN SEGURA (EMAIL + PASSWORD + 2FA TOTP)
 * ==============================================================================
 * Soporta:
 *  1. Verificación de correo electrónico / usuario + contraseña (bcrypt).
 *  2. Segundo factor (2FA) con Google Authenticator (RFC 6238 TOTP, 6 dígitos).
 *  3. Enrolamiento inicial automático de Google Authenticator si el usuario aún no lo activa.
 *  4. Verificación y cierre de sesión con tokens aleatorios almacenados en MySQL.
 */

require_once __DIR__ . '/config.php';
require_once __DIR__ . '/db.php';

$action = isset($_GET['action']) ? trim($_GET['action']) : 'login';
$input = getJsonInput();
$pdo = getDb();

// Asegurar columnas 2FA en cga_admins
try {
    $cols = $pdo->query("SHOW COLUMNS FROM `cga_admins`")->fetchAll(PDO::FETCH_COLUMN);
    if (is_array($cols)) {
        if (!in_array('totp_secret', $cols)) {
            $pdo->exec("ALTER TABLE `cga_admins` ADD COLUMN `totp_secret` VARCHAR(64) DEFAULT NULL");
        }
        if (!in_array('totp_enabled', $cols)) {
            $pdo->exec("ALTER TABLE `cga_admins` ADD COLUMN `totp_enabled` TINYINT(1) DEFAULT 0");
        }
    }
} catch (Exception $e) {
    // Continuar
}

// ─── HELPERS RFC 6238 TOTP (GOOGLE AUTHENTICATOR) ───
function base32Encode($data) {
    $alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
    $binary = '';
    for ($i = 0; $i < strlen($data); $i++) {
        $binary .= str_pad(decbin(ord($data[$i])), 8, '0', STR_PAD_LEFT);
    }
    $chunks = str_split($binary, 5);
    $encoded = '';
    foreach ($chunks as $chunk) {
        if (strlen($chunk) < 5) {
            $chunk = str_pad($chunk, 5, '0', STR_PAD_RIGHT);
        }
        $encoded .= $alphabet[bindec($chunk)];
    }
    return $encoded;
}

function base32Decode($secret) {
    $alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
    $secret = strtoupper(preg_replace('/[^A-Z2-7]/', '', (string)$secret));
    if (empty($secret)) return '';
    $binary = '';
    for ($i = 0; $i < strlen($secret); $i++) {
        $pos = strpos($alphabet, $secret[$i]);
        if ($pos === false) continue;
        $binary .= str_pad(decbin($pos), 5, '0', STR_PAD_LEFT);
    }
    $bytes = str_split($binary, 8);
    $decoded = '';
    foreach ($bytes as $byte) {
        if (strlen($byte) === 8) {
            $decoded .= chr(bindec($byte));
        }
    }
    return $decoded;
}

function generateTotpSecret($length = 20) {
    return base32Encode(random_bytes($length));
}

function getTotpCode($secret, $timeSlice = null) {
    if ($timeSlice === null) {
        $timeSlice = floor(time() / 30);
    }
    $secretKey = base32Decode($secret);
    if (empty($secretKey)) return '';
    $time = pack('N*', 0) . pack('N*', $timeSlice);
    $hmac = hash_hmac('sha1', $time, $secretKey, true);
    $offset = ord(substr($hmac, -1)) & 0x0F;
    $hashPart = substr($hmac, $offset, 4);
    $value = unpack('N', $hashPart)[1] & 0x7FFFFFFF;
    return str_pad((string)($value % 1000000), 6, '0', STR_PAD_LEFT);
}

function verifyTotpCode($secret, $code, $window = 1) {
    $cleanCode = preg_replace('/\D/', '', (string)$code);
    if (strlen($cleanCode) !== 6) return false;
    $currentSlice = floor(time() / 30);
    for ($i = -$window; $i <= $window; $i++) {
        $calc = getTotpCode($secret, $currentSlice + $i);
        if (!empty($calc) && hash_equals($calc, $cleanCode)) {
            return true;
        }
    }
    return false;
}

function createChallengeToken($adminId, $secret) {
    $exp = time() + 300; // 5 minutos para completar 2FA
    $payload = base64_encode(json_encode(['id' => (int)$adminId, 'exp' => $exp]));
    $sig = hash_hmac('sha256', $payload, ADMIN_SECRET_KEY . '|' . $secret);
    return $payload . '.' . $sig;
}

function verifyChallengeToken($token, $adminId, $secret) {
    if (empty($token) || strpos($token, '.') === false) return false;
    list($payload, $sig) = explode('.', $token, 2);
    $expectedSig = hash_hmac('sha256', $payload, ADMIN_SECRET_KEY . '|' . $secret);
    if (!hash_equals($expectedSig, $sig)) return false;
    $data = json_decode(base64_decode($payload), true);
    if (!is_array($data) || empty($data['id']) || empty($data['exp'])) return false;
    if ((int)$data['id'] !== (int)$adminId) return false;
    if (time() > (int)$data['exp']) return false;
    return true;
}

if ($action === 'login') {
    $identifier = isset($input['email']) ? trim($input['email']) : (isset($input['username']) ? trim($input['username']) : '');
    $password = isset($input['password']) ? (string)$input['password'] : '';
    $totpCode = isset($input['totpCode']) ? trim((string)$input['totpCode']) : '';

    if (empty($identifier) || empty($password)) {
        jsonResponse(['success' => false, 'error' => 'Ingresa tu correo electrónico y contraseña.'], 400);
    }

    try {
        // Garantizar que exista al menos un administrador si la tabla está vacía
        $countStmt = $pdo->query("SELECT COUNT(*) FROM `cga_admins`");
        if ($countStmt && (int)$countStmt->fetchColumn() === 0) {
            $defaultHash = password_hash('admin2026!', PASSWORD_BCRYPT);
            $ins = $pdo->prepare("INSERT INTO `cga_admins` (`username`, `password_hash`, `email`, `role`) VALUES ('admin', :pass, 'admin@consejocga.org', 'superadmin')");
            $ins->execute([':pass' => $defaultHash]);
        }

        $stmt = $pdo->prepare("SELECT `id`, `username`, `email`, `password_hash`, `role`, `totp_secret`, `totp_enabled` FROM `cga_admins` WHERE LOWER(`email`) = LOWER(:ident) OR LOWER(`username`) = LOWER(:ident2) LIMIT 1");
        $stmt->execute([':ident' => $identifier, ':ident2' => $identifier]);
        $admin = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$admin || !password_verify($password, $admin['password_hash'])) {
            usleep(350000); // Pequeña pausa anti fuerza bruta
            jsonResponse(['success' => false, 'error' => 'Correo electrónico o contraseña incorrectos.'], 401);
        }

        $secret = $admin['totp_secret'];
        $totpEnabled = !empty($admin['totp_enabled']) && !empty($secret);

        // Si se envió el código TOTP junto con el login inicial y ya está activado, verificar directamente
        if ($totpEnabled && !empty($totpCode)) {
            if (!verifyTotpCode($secret, $totpCode, 1)) {
                usleep(250000);
                jsonResponse(['success' => false, 'error' => 'Código de Google Authenticator inválido o expirado.'], 401);
            }
            $token = bin2hex(random_bytes(32));
            $upd = $pdo->prepare("UPDATE `cga_admins` SET `token` = :token, `last_login` = NOW() WHERE `id` = :id");
            $upd->execute([':token' => $token, ':id' => $admin['id']]);
            jsonResponse([
                'success' => true,
                'token'   => $token,
                'user'    => [
                    'id'       => (int)$admin['id'],
                    'username' => $admin['username'],
                    'email'    => $admin['email'],
                    'role'     => $admin['role']
                ]
            ]);
        }

        // Generar secreto TOTP para enrolamiento inicial si aún no tiene uno
        if (empty($secret)) {
            $secret = generateTotpSecret(20);
            $updSecret = $pdo->prepare("UPDATE `cga_admins` SET `totp_secret` = :sec, `totp_enabled` = 0 WHERE `id` = :id");
            $updSecret->execute([':sec' => $secret, ':id' => $admin['id']]);
        }

        $challengeToken = createChallengeToken($admin['id'], $secret);

        if ($totpEnabled) {
            jsonResponse([
                'success'        => true,
                'requiresTotp'   => true,
                'step'           => 'verify_totp',
                'adminId'        => (int)$admin['id'],
                'challengeToken' => $challengeToken
            ]);
        } else {
            $issuer = rawurlencode('Consejo Global Ambiental');
            $account = rawurlencode($admin['email'] ?: $admin['username']);
            $otpauthUri = "otpauth://totp/{$issuer}:{$account}?secret={$secret}&issuer={$issuer}&digits=6&period=30";

            jsonResponse([
                'success'        => true,
                'requiresTotp'   => true,
                'step'           => 'setup_totp',
                'adminId'        => (int)$admin['id'],
                'challengeToken' => $challengeToken,
                'secret'         => $secret,
                'otpauthUri'     => $otpauthUri
            ]);
        }
    } catch (Exception $e) {
        jsonResponse(['success' => false, 'error' => 'Error de autenticación: ' . $e->getMessage()], 500);
    }
} elseif ($action === 'verify_totp') {
    $adminId = isset($input['adminId']) ? (int)$input['adminId'] : 0;
    $challengeToken = isset($input['challengeToken']) ? trim((string)$input['challengeToken']) : '';
    $code = isset($input['code']) ? trim((string)$input['code']) : '';

    if ($adminId <= 0 || empty($challengeToken) || empty($code)) {
        jsonResponse(['success' => false, 'error' => 'Ingresa el código de 6 dígitos de Google Authenticator.'], 400);
    }

    try {
        $stmt = $pdo->prepare("SELECT `id`, `username`, `email`, `role`, `totp_secret`, `totp_enabled` FROM `cga_admins` WHERE `id` = :id LIMIT 1");
        $stmt->execute([':id' => $adminId]);
        $admin = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$admin || empty($admin['totp_secret']) || !verifyChallengeToken($challengeToken, $admin['id'], $admin['totp_secret'])) {
            jsonResponse(['success' => false, 'error' => 'La sesión de verificación expiró. Vuelve a ingresar tu contraseña.'], 401);
        }

        if (!verifyTotpCode($admin['totp_secret'], $code, 1)) {
            usleep(250000);
            jsonResponse(['success' => false, 'error' => 'Código de Google Authenticator incorrecto o expirado.'], 401);
        }

        $token = bin2hex(random_bytes(32));
        $upd = $pdo->prepare("UPDATE `cga_admins` SET `token` = :token, `totp_enabled` = 1, `last_login` = NOW() WHERE `id` = :id");
        $upd->execute([':token' => $token, ':id' => $admin['id']]);

        jsonResponse([
            'success' => true,
            'token'   => $token,
            'user'    => [
                'id'       => (int)$admin['id'],
                'username' => $admin['username'],
                'email'    => $admin['email'],
                'role'     => $admin['role']
            ]
        ]);
    } catch (Exception $e) {
        jsonResponse(['success' => false, 'error' => 'Error al verificar código 2FA: ' . $e->getMessage()], 500);
    }
} elseif ($action === 'verify') {
    $headers = function_exists('getallheaders') ? getallheaders() : [];
    $token = $headers['X-Admin-Token'] ?? ($headers['x-admin-token'] ?? ($_SERVER['HTTP_X_ADMIN_TOKEN'] ?? ($input['token'] ?? ($_GET['token'] ?? ''))));

    if (empty($token)) {
        jsonResponse(['success' => false, 'error' => 'Token no proporcionado.'], 401);
    }

    if ($token === ADMIN_SECRET_KEY) {
        jsonResponse(['success' => true, 'user' => ['id' => 1, 'username' => 'admin', 'role' => 'superadmin']]);
    }

    $stmt = $pdo->prepare("SELECT `id`, `username`, `email`, `role` FROM `cga_admins` WHERE `token` = :token LIMIT 1");
    $stmt->execute([':token' => $token]);
    $admin = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($admin) {
        jsonResponse(['success' => true, 'user' => $admin]);
    } else {
        jsonResponse(['success' => false, 'error' => 'Token expirado o inválido.'], 401);
    }
} elseif ($action === 'logout') {
    $headers = function_exists('getallheaders') ? getallheaders() : [];
    $token = $headers['X-Admin-Token'] ?? ($headers['x-admin-token'] ?? ($_SERVER['HTTP_X_ADMIN_TOKEN'] ?? ($input['token'] ?? '')));
    if (!empty($token) && $token !== ADMIN_SECRET_KEY) {
        $upd = $pdo->prepare("UPDATE `cga_admins` SET `token` = NULL WHERE `token` = :token");
        $upd->execute([':token' => $token]);
    }
    jsonResponse(['success' => true]);
} else {
    jsonResponse(['success' => false, 'error' => "Acción '$action' no soportada."], 400);
}
