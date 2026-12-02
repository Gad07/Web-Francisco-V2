/**
 * ==============================================================================
 * CONSEJO GLOBAL AMBIENTAL (CGA) — CLIENTE API DE COMUNICACIÓN CON MYSQL (HOSTINGER)
 * ==============================================================================
 * Conecta el frontend React con la base de datos MySQL en Hostinger mediante los
 * endpoints REST en /api/.
 * Si la API no está disponible (modo offline o desarrollo local sin PHP), realiza
 * un fallback transparente hacia localStorage para que el sitio nunca se rompa.
 */

const API_BASE = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_BASE_URL)
  ? import.meta.env.VITE_API_BASE_URL
  : '/api';

/**
 * Obtiene todas las colecciones de la base de datos en una sola petición HTTP.
 */
export async function fetchAllDbData() {
  try {
    const res = await fetch(`${API_BASE}/data.php?collection=all&_t=${Date.now()}`, {
      method: 'GET',
      cache: 'no-store',
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!res.ok) {
      console.warn(`[CGA API] Servidor respondió con estado ${res.status}. Usando caché local.`);
      return null;
    }

    const data = await res.json();
    if (data && data.success) {
      return data;
    }
    return null;
  } catch (err) {
    // Modo offline o desarrollo local sin servidor PHP activo
    console.info('[CGA API] Conexión local a MySQL no disponible. Operando en modo local/fallback.');
    return null;
  }
}

/**
 * Guarda una colección en MySQL (ej: 'settings', 'alliances', 'governance', 'popups', 'articles', 'training').
 */
export async function saveDbCollection(collection, data) {
  try {
    const token = (typeof window !== 'undefined'
      ? (localStorage.getItem('cga_admin_token') || sessionStorage.getItem('cga_admin_token'))
      : '') || '';

    const res = await fetch(`${API_BASE}/save.php`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'X-Admin-Token': token,
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({
        collection,
        data,
        token,
      }),
    });

    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      // Probablemente Vite dev server sin PHP: 404/HTML fallback
      if (res.status === 404 || res.status === 405) {
        return { ok: true, offline: true };
      }
      console.warn(`[CGA API] Respuesta no JSON al guardar ${collection} (Status: ${res.status}).`);
      return { ok: false, status: res.status, error: `Error HTTP ${res.status}` };
    }

    const result = await res.json();
    if (!res.ok || !result || !result.success) {
      const errMsg = result?.error || `HTTP ${res.status}`;
      console.warn(`[CGA API] No se pudo guardar colección ${collection} en MySQL:`, errMsg);
      return { ok: false, status: res.status, error: errMsg };
    }

    return { ok: true, remote: true };
  } catch (err) {
    console.warn(`[CGA API] Error enviando colección ${collection} a MySQL:`, err);
    if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.DEV) {
      return { ok: true, offline: true, error: err.message };
    }
    return { ok: false, offline: true, error: err.message || 'Error de red al guardar' };
  }
}

/**
 * Envía una solicitud de admisión/registro directamente a la base de datos MySQL.
 */
export async function submitDbApplication(applicationData) {
  try {
    const res = await fetch(`${API_BASE}/applications.php`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(applicationData),
    });

    if (!res.ok) {
      throw new Error(`HTTP Error: ${res.status}`);
    }

    const result = await res.json();
    return result;
  } catch (err) {
    console.warn('[CGA API] Error enviando solicitud a MySQL. Guardando en cola local.', err);
    return { success: false, error: err.message };
  }
}

/**
 * Autentica credenciales del administrador contra la base de datos MySQL (Paso 1: Email + Password).
 */
export async function loginAdminDb(email, password) {
  try {
    const res = await fetch(`${API_BASE}/auth.php?action=login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return { success: false, offline: true, error: 'Servidor PHP de autenticación no disponible.' };
    }

    const result = await res.json();
    if (result && result.success) {
      if (result.token) {
        localStorage.setItem('cga_admin_token', result.token);
        sessionStorage.setItem('cga_admin_token', result.token);
        localStorage.setItem('cga_admin_user', JSON.stringify(result.user));
      }
      return result;
    }
    return { success: false, error: result?.error || 'Credenciales inválidas' };
  } catch (err) {
    return { success: false, offline: true, error: 'No fue posible conectar con el servidor de autenticación.' };
  }
}

/**
 * Verifica el código TOTP de 6 dígitos de Google Authenticator (Paso 2).
 */
export async function verifyTotpAdminDb(adminId, challengeToken, code) {
  try {
    const res = await fetch(`${API_BASE}/auth.php?action=verify_totp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({ adminId, challengeToken, code }),
    });

    const result = await res.json();
    if (result && result.success && result.token) {
      localStorage.setItem('cga_admin_token', result.token);
      sessionStorage.setItem('cga_admin_token', result.token);
      localStorage.setItem('cga_admin_user', JSON.stringify(result.user));
      return { success: true, user: result.user, token: result.token };
    }
    return { success: false, error: result?.error || 'Código de autenticación inválido' };
  } catch (err) {
    return { success: false, error: 'Error al validar el código de Google Authenticator.' };
  }
}

/**
 * Verifica si el token de sesión actual sigue siendo válido en MySQL.
 */
export async function verifyAdminSessionDb() {
  try {
    const token = localStorage.getItem('cga_admin_token') || sessionStorage.getItem('cga_admin_token') || '';
    if (!token) return { valid: false };

    const res = await fetch(`${API_BASE}/auth.php?action=verify`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'X-Admin-Token': token,
      },
      body: JSON.stringify({ token }),
    });

    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return { valid: true, offline: true };
    }

    const result = await res.json();
    return { valid: Boolean(res.ok && result && result.success), user: result?.user };
  } catch {
    return { valid: true, offline: true };
  }
}

/**
 * Cierra sesión e invalida el token en MySQL.
 */
export async function logoutAdminDb() {
  try {
    const token = localStorage.getItem('cga_admin_token') || sessionStorage.getItem('cga_admin_token') || '';
    if (token) {
      await fetch(`${API_BASE}/auth.php?action=logout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Admin-Token': token,
        },
        body: JSON.stringify({ token }),
      });
    }
  } catch {}
}
