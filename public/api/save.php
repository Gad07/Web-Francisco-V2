<?php
/**
 * ==============================================================================
 * CONSEJO GLOBAL AMBIENTAL (CGA) — ENDPOINT RELACIONAL DE GUARDADO (MYSQL)
 * ==============================================================================
 * Persiste los datos desde el panel de administración en tablas relacionales puras
 * en Hostinger, migrando columnas nuevas automáticamente antes de la transacción.
 */

require_once __DIR__ . '/config.php';
require_once __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['success' => false, 'error' => 'Método no permitido. Usa POST.'], 405);
}

$input = getJsonInput();

// Control estricto de acceso de administrador (con fallback a token en cuerpo JSON)
if (!checkAdminAuth($input)) {
    jsonResponse(['success' => false, 'error' => 'Acceso denegado. Se requiere autenticación de administrador.'], 401);
}

$collection = isset($input['collection']) ? trim($input['collection']) : '';
$data = isset($input['data']) ? $input['data'] : null;

if (empty($collection) || $data === null) {
    jsonResponse(['success' => false, 'error' => 'Faltan parámetros obligatorios: collection y data.'], 400);
}

$pdo = getDb();

function ensureColumn($pdo, $table, $col, $def) {
    try {
        $stmt = $pdo->query("SHOW COLUMNS FROM `$table` LIKE " . $pdo->quote($col));
        if (!$stmt || !$stmt->fetch()) {
            $pdo->exec("ALTER TABLE `$table` ADD COLUMN `$col` $def");
        }
    } catch (Exception $e) {
        // Ignorar si la tabla aún no existe o la columna ya existe
    }
}

function extractBilingual($val, $defaultEs = '') {
    if (is_array($val)) {
        return [
            'es' => isset($val['es']) ? (string)$val['es'] : $defaultEs,
            'en' => isset($val['en']) ? (string)$val['en'] : ''
        ];
    }
    if ($val === null) {
        return ['es' => $defaultEs, 'en' => ''];
    }
    return ['es' => (string)$val, 'en' => ''];
}

function parsePublishedAt($raw) {
    if (empty($raw) || !is_string($raw)) {
        return date('Y-m-d H:i:s');
    }
    $raw = trim($raw);
    if (preg_match('/^\d{4}-\d{2}-\d{2}(\s+\d{2}:\d{2}:\d{2})?$/', $raw)) {
        return strlen($raw) === 10 ? ($raw . ' 00:00:00') : $raw;
    }
    $months = [
        'enero' => '01', 'febrero' => '02', 'marzo' => '03', 'abril' => '04',
        'mayo' => '05', 'junio' => '06', 'julio' => '07', 'agosto' => '08',
        'septiembre' => '09', 'octubre' => '10', 'noviembre' => '11', 'diciembre' => '12',
        'january' => '01', 'february' => '02', 'march' => '03', 'april' => '04',
        'may' => '05', 'june' => '06', 'july' => '07', 'august' => '08',
        'september' => '09', 'october' => '10', 'november' => '11', 'december' => '12',
    ];
    $lower = mb_strtolower($raw, 'UTF-8');
    if (preg_match('/(\d{1,2})\s+(?:de\s+)?([a-záéíóú]+)\s+(?:de\s+)?(\d{4})/u', $lower, $m)) {
        $day = str_pad($m[1], 2, '0', STR_PAD_LEFT);
        $mon = $months[$m[2]] ?? '01';
        return "{$m[3]}-{$mon}-{$day} 00:00:00";
    }
    $ts = strtotime($raw);
    return $ts ? date('Y-m-d H:i:s', $ts) : date('Y-m-d H:i:s');
}

function extractBlocksText($blocks, $lang = 'es') {
    if (!is_array($blocks)) return '';
    $parts = [];
    foreach ($blocks as $b) {
        if (!is_array($b)) continue;
        $type = $b['type'] ?? '';
        if (in_array($type, ['paragraph', 'heading', 'quote', 'callout'])) {
            $txt = extractBilingual($b['text'] ?? '');
            $val = $txt[$lang] ?: ($lang === 'es' ? '' : $txt['es']);
            if (!empty($val)) $parts[] = $val;
        } elseif ($type === 'keyPoints' && !empty($b['items']) && is_array($b['items'])) {
            foreach ($b['items'] as $it) {
                $txt = extractBilingual($it);
                if (!empty($txt[$lang])) $parts[] = '• ' . $txt[$lang];
            }
        } elseif ($type === 'columns' && !empty($b['columns']) && is_array($b['columns'])) {
            foreach ($b['columns'] as $col) {
                if (!is_array($col)) continue;
                $t = extractBilingual($col['title'] ?? '');
                $d = extractBilingual($col['text'] ?? '');
                if (!empty($t[$lang])) $parts[] = $t[$lang];
                if (!empty($d[$lang])) $parts[] = $d[$lang];
            }
        }
    }
    return implode("\n\n", $parts);
}

// ── MIGRACIONES DDL SEGURAS ANTES DE INICIAR TRANSACCIÓN ──
try {
    if ($collection === 'settings') {
        ensureColumn($pdo, 'cga_site_settings', 'banner_message_en', "VARCHAR(500) DEFAULT ''");
        ensureColumn($pdo, 'cga_site_settings', 'banner_cta_text_en', "VARCHAR(100) DEFAULT ''");
        ensureColumn($pdo, 'cga_marquee_texts', 'text_content_en', "VARCHAR(255) DEFAULT ''");
        ensureColumn($pdo, 'cga_marquee_images', 'crop_position', "VARCHAR(30) DEFAULT 'center'");
    } elseif ($collection === 'alliances') {
        ensureColumn($pdo, 'cga_alliances', 'tag_en', "VARCHAR(100) DEFAULT ''");
    } elseif ($collection === 'governance') {
        $colsToAdd = [
            'num'       => "VARCHAR(50) DEFAULT ''",
            'area_es'   => "VARCHAR(255) DEFAULT ''",
            'area_en'   => "VARCHAR(255) DEFAULT ''",
            'quote_es'  => "TEXT DEFAULT NULL",
            'quote_en'  => "TEXT DEFAULT NULL",
            'facebook'  => "VARCHAR(255) DEFAULT ''",
            'instagram' => "VARCHAR(255) DEFAULT ''",
            'twitter'   => "VARCHAR(255) DEFAULT ''"
        ];
        foreach ($colsToAdd as $col => $def) {
            ensureColumn($pdo, 'cga_governance', $col, $def);
        }
    } elseif ($collection === 'popups') {
        $popupCols = [
            'title_en'                 => "VARCHAR(255) DEFAULT ''",
            'subtitle_en'              => "VARCHAR(255) DEFAULT ''",
            'message_en'               => "TEXT DEFAULT NULL",
            'highlight_badge_en'       => "VARCHAR(100) DEFAULT ''",
            'cta_text_en'              => "VARCHAR(100) DEFAULT ''",
            'secondary_cta_text_en'    => "VARCHAR(100) DEFAULT ''",
            'bg_type'                  => "VARCHAR(30) DEFAULT ''",
            'bg_color'                 => "VARCHAR(30) DEFAULT ''",
            'has_gradient'             => "TINYINT(1) DEFAULT 0",
            'gradient_secondary_color' => "VARCHAR(30) DEFAULT ''",
            'gradient_direction'       => "VARCHAR(20) DEFAULT 'to-b'",
            'bg_image'                 => "VARCHAR(500) DEFAULT ''",
            'bg_opacity'               => "INT DEFAULT 80",
            'bg_filter'                => "VARCHAR(30) DEFAULT 'normal'",
            'bg_overlay'               => "VARCHAR(30) DEFAULT 'dark'",
            'element_position'         => "VARCHAR(30) DEFAULT 'bottom-right'",
            'element_size'             => "VARCHAR(20) DEFAULT 'md'",
            'element_opacity'          => "INT DEFAULT 30",
            'element_filter'           => "VARCHAR(30) DEFAULT 'none'",
            'sort_order'               => "INT DEFAULT 0"
        ];
        foreach ($popupCols as $col => $def) {
            ensureColumn($pdo, 'cga_popups', $col, $def);
        }
    } elseif ($collection === 'articles') {
        $artCols = [
            'category_es'                 => "VARCHAR(191) DEFAULT ''",
            'category_en'                 => "VARCHAR(191) DEFAULT ''",
            'author_role_en'              => "VARCHAR(255) DEFAULT ''",
            'card_style'                  => "VARCHAR(50) DEFAULT 'classic'",
            'detail_layout'               => "VARCHAR(50) DEFAULT 'classic'",
            'hero_style'                  => "VARCHAR(50) DEFAULT 'solid-beige'",
            'hero_png_position'           => "VARCHAR(20) DEFAULT 'right'",
            'hero_png_size'               => "VARCHAR(20) DEFAULT 'md'",
            'hero_png_opacity'            => "DECIMAL(4,2) DEFAULT 0.85",
            'hero_png_has_beige_overlay'  => "TINYINT(1) DEFAULT 0",
            'hero_png_overlay_opacity'    => "DECIMAL(4,2) DEFAULT 0.25",
            'hero_bg_image'               => "VARCHAR(500) DEFAULT ''",
            'hero_bg_opacity'             => "DECIMAL(4,2) DEFAULT 0.30",
            'hero_bg_overlay_opacity'     => "DECIMAL(4,2) DEFAULT 0.90",
            'display_date'                => "VARCHAR(100) DEFAULT ''",
            'external_url'                => "VARCHAR(500) DEFAULT ''",
            'doi'                         => "VARCHAR(255) DEFAULT ''",
            'journal'                     => "VARCHAR(255) DEFAULT ''",
            'is_featured'                 => "TINYINT(1) DEFAULT 0"
        ];
        foreach ($artCols as $col => $def) {
            ensureColumn($pdo, 'cga_articles', $col, $def);
        }
        $pdo->exec("
            CREATE TABLE IF NOT EXISTS `cga_article_blocks` (
              `id` INT AUTO_INCREMENT PRIMARY KEY,
              `article_id` VARCHAR(191) NOT NULL,
              `block_id` VARCHAR(191) DEFAULT '',
              `block_type` VARCHAR(50) NOT NULL,
              `block_payload` LONGTEXT NOT NULL,
              `sort_order` INT DEFAULT 0,
              KEY `idx_article_id` (`article_id`)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
        ");
    } elseif ($collection === 'training') {
        ensureColumn($pdo, 'cga_training_org_section', 'stats_json', "LONGTEXT DEFAULT NULL");
        ensureColumn($pdo, 'cga_training_org_section', 'programs_json', "LONGTEXT DEFAULT NULL");
        ensureColumn($pdo, 'cga_training_org_section', 'benefits_json', "LONGTEXT DEFAULT NULL");
        ensureColumn($pdo, 'cga_training_org_section', 'calendario_json', "LONGTEXT DEFAULT NULL");
        ensureColumn($pdo, 'cga_training_courses', 'duration_text', "VARCHAR(150) DEFAULT ''");
        ensureColumn($pdo, 'cga_training_courses', 'dates_text', "VARCHAR(150) DEFAULT ''");
        ensureColumn($pdo, 'cga_training_courses', 'target_es', "VARCHAR(255) DEFAULT ''");
        ensureColumn($pdo, 'cga_training_courses', 'target_en', "VARCHAR(255) DEFAULT ''");
        ensureColumn($pdo, 'cga_training_courses', 'extra_data', "LONGTEXT DEFAULT NULL");
    } elseif ($collection === 'applications') {
        ensureColumn($pdo, 'cga_applications', 'scholarship', "VARCHAR(50) DEFAULT 'no'");
        ensureColumn($pdo, 'cga_applications', 'display_date', "VARCHAR(100) DEFAULT ''");
    }
} catch (Exception $e) {
    // Continuar incluso si alguna migración no es necesaria
}

try {
    $pdo->beginTransaction();

    switch ($collection) {
        case 'settings':
            $banner = isset($data['banner']) ? $data['banner'] : $data;
            $msg = extractBilingual($banner['message'] ?? '');
            $cta = extractBilingual($banner['ctaText'] ?? 'Conocer más', 'Conocer más');

            $stmt = $pdo->prepare("
                INSERT INTO `cga_site_settings` (
                    `id`, `banner_enabled`, `banner_style`, `banner_message`, `banner_message_en`, `banner_show_cta`,
                    `banner_cta_text`, `banner_cta_text_en`, `banner_cta_link`, `banner_theme`, `banner_bg_color`, `banner_text_color`,
                    `banner_gradient_enabled`, `banner_gradient_direction`, `banner_gradient_from`, `banner_gradient_to`,
                    `banner_marquee_speed`, `banner_image_height`
                ) VALUES (
                    1, :enabled, :style, :message, :message_en, :show_cta,
                    :cta_text, :cta_text_en, :cta_link, :theme, :bg_color, :text_color,
                    :grad_enabled, :grad_dir, :grad_from, :grad_to,
                    :speed, :img_height
                ) ON DUPLICATE KEY UPDATE
                    `banner_enabled` = :enabled_u,
                    `banner_style` = :style_u,
                    `banner_message` = :message_u,
                    `banner_message_en` = :message_en_u,
                    `banner_show_cta` = :show_cta_u,
                    `banner_cta_text` = :cta_text_u,
                    `banner_cta_text_en` = :cta_text_en_u,
                    `banner_cta_link` = :cta_link_u,
                    `banner_theme` = :theme_u,
                    `banner_bg_color` = :bg_color_u,
                    `banner_text_color` = :text_color_u,
                    `banner_gradient_enabled` = :grad_enabled_u,
                    `banner_gradient_direction` = :grad_dir_u,
                    `banner_gradient_from` = :grad_from_u,
                    `banner_gradient_to` = :grad_to_u,
                    `banner_marquee_speed` = :speed_u,
                    `banner_image_height` = :img_height_u
            ");

            $enabled = !empty($banner['enabled']) ? 1 : 0;
            $style = $banner['bannerStyle'] ?? 'static';
            $showCta = !empty($banner['showCta']) ? 1 : 0;
            $ctaLink = $banner['ctaLink'] ?? '/contacto';
            $theme = $banner['theme'] ?? 'moss';
            $bgColor = $banner['bgColor'] ?? '#4a5a22';
            $textColor = $banner['textColor'] ?? '#f5efe3';
            $gradEnabled = !empty($banner['gradientEnabled']) ? 1 : 0;
            $gradDir = $banner['gradientDirection'] ?? 'to-r';
            $gradFrom = $banner['gradientFrom'] ?? '#4a5a22';
            $gradTo = $banner['gradientTo'] ?? '#2d3813';
            $speed = (int)($banner['marqueeSpeed'] ?? 28);
            $imgHeight = (int)($banner['imageHeight'] ?? 72);

            $stmt->execute([
                ':enabled' => $enabled, ':style' => $style, ':message' => $msg['es'], ':message_en' => $msg['en'], ':show_cta' => $showCta,
                ':cta_text' => $cta['es'], ':cta_text_en' => $cta['en'], ':cta_link' => $ctaLink, ':theme' => $theme, ':bg_color' => $bgColor, ':text_color' => $textColor,
                ':grad_enabled' => $gradEnabled, ':grad_dir' => $gradDir, ':grad_from' => $gradFrom, ':grad_to' => $gradTo,
                ':speed' => $speed, ':img_height' => $imgHeight,
                ':enabled_u' => $enabled, ':style_u' => $style, ':message_u' => $msg['es'], ':message_en_u' => $msg['en'], ':show_cta_u' => $showCta,
                ':cta_text_u' => $cta['es'], ':cta_text_en_u' => $cta['en'], ':cta_link_u' => $ctaLink, ':theme_u' => $theme, ':bg_color_u' => $bgColor, ':text_color_u' => $textColor,
                ':grad_enabled_u' => $gradEnabled, ':grad_dir_u' => $gradDir, ':grad_from_u' => $gradFrom, ':grad_to_u' => $gradTo,
                ':speed_u' => $speed, ':img_height_u' => $imgHeight
            ]);

            if (isset($banner['marqueeTexts']) && is_array($banner['marqueeTexts'])) {
                $pdo->exec("DELETE FROM `cga_marquee_texts`");
                $textIns = $pdo->prepare("INSERT INTO `cga_marquee_texts` (`text_content`, `text_content_en`, `sort_order`) VALUES (:text, :text_en, :sort)");
                foreach ($banner['marqueeTexts'] as $idx => $t) {
                    $mt = extractBilingual($t);
                    if (trim($mt['es']) !== '') {
                        $textIns->execute([':text' => trim($mt['es']), ':text_en' => trim($mt['en']), ':sort' => $idx]);
                    }
                }
            }

            if (isset($banner['marqueeImages']) && is_array($banner['marqueeImages'])) {
                $pdo->exec("DELETE FROM `cga_marquee_images`");
                $imgIns = $pdo->prepare("INSERT INTO `cga_marquee_images` (`image_url`, `link_url`, `crop_position`, `sort_order`) VALUES (:url, :link, :pos, :sort)");
                foreach ($banner['marqueeImages'] as $idx => $img) {
                    $url = is_array($img) ? ($img['url'] ?? '') : (is_string($img) ? $img : '');
                    $link = is_array($img) ? ($img['link'] ?? '') : '';
                    $pos = is_array($img) ? ($img['position'] ?? 'center') : 'center';
                    if (!empty($url)) {
                        $imgIns->execute([':url' => $url, ':link' => $link, ':pos' => $pos, ':sort' => $idx]);
                    }
                }
            }
            break;

        case 'alliances':
            if (is_array($data)) {
                $pdo->exec("DELETE FROM `cga_alliances`");
                $insert = $pdo->prepare("
                    INSERT INTO `cga_alliances` (
                        `id`, `name`, `short_name`, `acronym`, `type`, `scope_es`, `scope_en`,
                        `role_es`, `role_en`, `tag`, `tag_en`, `logo`, `website`, `sort_order`
                    ) VALUES (
                        :id, :name, :short_name, :acronym, :type, :scope_es, :scope_en,
                        :role_es, :role_en, :tag, :tag_en, :logo, :website, :sort
                    )
                ");

                foreach ($data as $i => $item) {
                    $scope = extractBilingual($item['scope'] ?? '');
                    $role = extractBilingual($item['role'] ?? '');
                    $tag = extractBilingual($item['tag'] ?? '');

                    $insert->execute([
                        ':id'         => $item['id'] ?? ('alliance-' . ($i + 1)),
                        ':name'       => $item['name'] ?? '',
                        ':short_name' => $item['shortName'] ?? '',
                        ':acronym'    => $item['acronym'] ?? '',
                        ':type'       => $item['type'] ?? 'multilateral',
                        ':scope_es'   => $scope['es'],
                        ':scope_en'   => $scope['en'],
                        ':role_es'    => $role['es'],
                        ':role_en'    => $role['en'],
                        ':tag'        => $tag['es'],
                        ':tag_en'     => $tag['en'],
                        ':logo'       => $item['logo'] ?? '',
                        ':website'    => $item['website'] ?? '',
                        ':sort'       => $i
                    ]);
                }
            }
            break;

        case 'governance':
            if (is_array($data)) {
                $pdo->exec("DELETE FROM `cga_governance_responsibilities`");
                $pdo->exec("DELETE FROM `cga_governance`");

                $insertGov = $pdo->prepare("
                    INSERT INTO `cga_governance` (
                        `id`, `num`, `name`, `role_es`, `role_en`, `display_role_es`, `display_role_en`,
                        `category`, `tag_es`, `tag_en`, `area_es`, `area_en`, `country_es`, `country_en`, `img`,
                        `bio_es`, `bio_en`, `quote_es`, `quote_en`, `email`, `linkedin`, `whatsapp`, `phone_mx`, `phone_ca`,
                        `facebook`, `instagram`, `twitter`, `sort_order`
                    ) VALUES (
                        :id, :num, :name, :role_es, :role_en, :display_role_es, :display_role_en,
                        :category, :tag_es, :tag_en, :area_es, :area_en, :country_es, :country_en, :img,
                        :bio_es, :bio_en, :quote_es, :quote_en, :email, :linkedin, :whatsapp, :phone_mx, :phone_ca,
                        :facebook, :instagram, :twitter, :sort
                    )
                ");

                $insertResp = $pdo->prepare("
                    INSERT INTO `cga_governance_responsibilities` (
                        `governance_id`, `responsibility_es`, `responsibility_en`, `sort_order`
                    ) VALUES (:gov_id, :resp_es, :resp_en, :sort)
                ");

                foreach ($data as $i => $m) {
                    $mId = $m['id'] ?? ('member-' . ($i + 1));
                    $role = extractBilingual($m['role'] ?? '');
                    $displayRole = extractBilingual($m['displayRole'] ?? $role);
                    $tag = extractBilingual($m['tag'] ?? '');
                    $area = extractBilingual($m['area'] ?? '');
                    $country = extractBilingual($m['country'] ?? '');
                    $bio = extractBilingual($m['bio'] ?? '');
                    $quote = extractBilingual($m['quote'] ?? '');
                    $social = $m['social'] ?? [];

                    $insertGov->execute([
                        ':id'              => $mId,
                        ':num'             => $m['num'] ?? str_pad($i + 1, 2, '0', STR_PAD_LEFT),
                        ':name'            => $m['name'] ?? '',
                        ':role_es'         => $role['es'],
                        ':role_en'         => $role['en'],
                        ':display_role_es' => $displayRole['es'],
                        ':display_role_en' => $displayRole['en'],
                        ':category'        => $m['category'] ?? 'consejeria',
                        ':tag_es'          => $tag['es'],
                        ':tag_en'          => $tag['en'],
                        ':area_es'         => $area['es'],
                        ':area_en'         => $area['en'],
                        ':country_es'      => $country['es'],
                        ':country_en'      => $country['en'],
                        ':img'             => $m['img'] ?? '',
                        ':bio_es'          => $bio['es'],
                        ':bio_en'          => $bio['en'],
                        ':quote_es'        => $quote['es'],
                        ':quote_en'        => $quote['en'],
                        ':email'           => $social['email'] ?? ($m['email'] ?? ''),
                        ':linkedin'        => $social['linkedin'] ?? ($m['linkedin'] ?? ''),
                        ':whatsapp'        => $social['whatsapp'] ?? ($m['whatsapp'] ?? ''),
                        ':phone_mx'        => $social['phoneMx'] ?? ($m['phoneMx'] ?? ''),
                        ':phone_ca'        => $social['phoneCa'] ?? ($m['phoneCa'] ?? ''),
                        ':facebook'        => $social['facebook'] ?? ($m['facebook'] ?? ''),
                        ':instagram'       => $social['instagram'] ?? ($m['instagram'] ?? ''),
                        ':twitter'         => $social['twitter'] ?? ($m['twitter'] ?? ''),
                        ':sort'            => $i
                    ]);

                    if (isset($m['responsibilities']) && is_array($m['responsibilities'])) {
                        foreach ($m['responsibilities'] as $rIdx => $rp) {
                            $rpBi = extractBilingual($rp);
                            if (!empty(trim($rpBi['es'])) || !empty(trim($rpBi['en']))) {
                                $insertResp->execute([
                                    ':gov_id'  => $mId,
                                    ':resp_es' => $rpBi['es'],
                                    ':resp_en' => $rpBi['en'],
                                    ':sort'    => $rIdx
                                ]);
                            }
                        }
                    }
                }
            }
            break;

        case 'popups':
            if (is_array($data)) {
                $pdo->exec("DELETE FROM `cga_popups`");
                $insert = $pdo->prepare("
                    INSERT INTO `cga_popups` (
                        `id`, `name`, `enabled`, `design_type`, `target_route`, `trigger_type`,
                        `trigger_delay_seconds`, `trigger_scroll_percent`, `has_cta_button`,
                        `title`, `title_en`, `subtitle`, `subtitle_en`, `message`, `message_en`,
                        `image`, `png_element`, `highlight_badge`, `highlight_badge_en`,
                        `cta_text`, `cta_text_en`, `cta_link`,
                        `secondary_cta_text`, `secondary_cta_text_en`, `secondary_cta_link`,
                        `corner_position`, `once_per_session`,
                        `bg_type`, `bg_color`, `has_gradient`, `gradient_secondary_color`, `gradient_direction`,
                        `bg_image`, `bg_opacity`, `bg_filter`, `bg_overlay`,
                        `element_position`, `element_size`, `element_opacity`, `element_filter`, `sort_order`
                    ) VALUES (
                        :id, :name, :enabled, :design_type, :target_route, :trigger_type,
                        :trigger_delay_seconds, :trigger_scroll_percent, :has_cta_button,
                        :title, :title_en, :subtitle, :subtitle_en, :message, :message_en,
                        :image, :png_element, :highlight_badge, :highlight_badge_en,
                        :cta_text, :cta_text_en, :cta_link,
                        :secondary_cta_text, :secondary_cta_text_en, :secondary_cta_link,
                        :corner_position, :once_per_session,
                        :bg_type, :bg_color, :has_gradient, :gradient_secondary_color, :gradient_direction,
                        :bg_image, :bg_opacity, :bg_filter, :bg_overlay,
                        :element_position, :element_size, :element_opacity, :element_filter, :sort_order
                    )
                ");

                foreach ($data as $i => $p) {
                    $title = extractBilingual($p['title'] ?? '');
                    $subtitle = extractBilingual($p['subtitle'] ?? '');
                    $message = extractBilingual($p['message'] ?? '');
                    $badge = extractBilingual($p['highlightBadge'] ?? '');
                    $ctaText = extractBilingual($p['ctaText'] ?? '');
                    $secCtaText = extractBilingual($p['secondaryCtaText'] ?? '');

                    $insert->execute([
                        ':id'                       => $p['id'] ?? ('popup-' . uniqid()),
                        ':name'                     => (string)($p['name'] ?? ''),
                        ':enabled'                  => !empty($p['enabled']) ? 1 : 0,
                        ':design_type'              => $p['designType'] ?? 'split-modal',
                        ':target_route'             => $p['targetRoute'] ?? '/',
                        ':trigger_type'             => $p['triggerType'] ?? 'time',
                        ':trigger_delay_seconds'    => (int)($p['triggerDelaySeconds'] ?? 2),
                        ':trigger_scroll_percent'   => (int)($p['triggerScrollPercent'] ?? 25),
                        ':has_cta_button'           => ($p['hasCtaButton'] ?? true) ? 1 : 0,
                        ':title'                    => $title['es'],
                        ':title_en'                 => $title['en'],
                        ':subtitle'                 => $subtitle['es'],
                        ':subtitle_en'              => $subtitle['en'],
                        ':message'                  => $message['es'],
                        ':message_en'               => $message['en'],
                        ':image'                    => $p['image'] ?? '',
                        ':png_element'              => $p['pngElement'] ?? '',
                        ':highlight_badge'          => $badge['es'],
                        ':highlight_badge_en'       => $badge['en'],
                        ':cta_text'                 => $ctaText['es'],
                        ':cta_text_en'              => $ctaText['en'],
                        ':cta_link'                 => $p['ctaLink'] ?? '',
                        ':secondary_cta_text'       => $secCtaText['es'],
                        ':secondary_cta_text_en'    => $secCtaText['en'],
                        ':secondary_cta_link'       => $p['secondaryCtaLink'] ?? '',
                        ':corner_position'          => $p['cornerPosition'] ?? 'bottom-right',
                        ':once_per_session'         => !empty($p['oncePerSession']) ? 1 : 0,
                        ':bg_type'                  => $p['bgType'] ?? '',
                        ':bg_color'                 => $p['bgColor'] ?? '',
                        ':has_gradient'             => !empty($p['hasGradient']) ? 1 : 0,
                        ':gradient_secondary_color' => $p['gradientSecondaryColor'] ?? '',
                        ':gradient_direction'       => $p['gradientDirection'] ?? 'to-b',
                        ':bg_image'                 => $p['bgImage'] ?? '',
                        ':bg_opacity'               => isset($p['bgOpacity']) ? (int)$p['bgOpacity'] : 80,
                        ':bg_filter'                => $p['bgFilter'] ?? 'normal',
                        ':bg_overlay'               => $p['bgOverlay'] ?? 'dark',
                        ':element_position'         => $p['elementPosition'] ?? 'bottom-right',
                        ':element_size'             => $p['elementSize'] ?? 'md',
                        ':element_opacity'          => isset($p['elementOpacity']) ? (int)$p['elementOpacity'] : 30,
                        ':element_filter'           => $p['elementFilter'] ?? 'none',
                        ':sort_order'               => $i
                    ]);
                }
            }
            break;

        case 'articles':
            if (is_array($data)) {
                $pdo->exec("DELETE FROM `cga_article_blocks`");
                $pdo->exec("DELETE FROM `cga_articles`");
                $insert = $pdo->prepare("
                    INSERT INTO `cga_articles` (
                        `id`, `alias_id`, `slug`, `title_es`, `title_en`, `excerpt_es`, `excerpt_en`,
                        `content_es`, `content_en`, `category`, `category_es`, `category_en`,
                        `author_name`, `author_role`, `author_role_en`,
                        `author_img`, `hero_img`, `hero_png`, `card_style`, `detail_layout`,
                        `hero_style`, `hero_png_position`, `hero_png_size`, `hero_png_opacity`,
                        `hero_png_has_beige_overlay`, `hero_png_overlay_opacity`,
                        `hero_bg_image`, `hero_bg_opacity`, `hero_bg_overlay_opacity`,
                        `display_date`, `external_url`, `doi`, `journal`,
                        `read_time_minutes`, `tags`, `is_featured`, `status`, `published_at`
                    ) VALUES (
                        :id, :alias, :slug, :title_es, :title_en, :excerpt_es, :excerpt_en,
                        :content_es, :content_en, :category, :category_es, :category_en,
                        :author_name, :author_role, :author_role_en,
                        :author_img, :hero_img, :hero_png, :card_style, :detail_layout,
                        :hero_style, :hero_png_position, :hero_png_size, :hero_png_opacity,
                        :hero_png_has_beige_overlay, :hero_png_overlay_opacity,
                        :hero_bg_image, :hero_bg_opacity, :hero_bg_overlay_opacity,
                        :display_date, :external_url, :doi, :journal,
                        :read_time, :tags, :is_featured, :status, :published_at
                    )
                ");

                $insertBlock = $pdo->prepare("
                    INSERT INTO `cga_article_blocks` (
                        `article_id`, `block_id`, `block_type`, `block_payload`, `sort_order`
                    ) VALUES (:article_id, :block_id, :block_type, :block_payload, :sort_order)
                ");

                foreach ($data as $art) {
                    $artId = $art['id'] ?? ('art-' . uniqid());
                    $author = $art['author'] ?? [];
                    $tags = isset($art['tags']) && is_array($art['tags']) ? implode(',', $art['tags']) : ($art['tags'] ?? '');

                    if (is_array($author)) {
                        $authorName = $author['name'] ?? ($art['authorName'] ?? 'Consejo Global Ambiental');
                        $authorRoleBi = extractBilingual($author['role'] ?? ($art['authorRole'] ?? ''));
                        $authorImg = $author['img'] ?? ($art['authorImg'] ?? '');
                    } else {
                        $authorName = (string)$author ?: ($art['authorName'] ?? 'Consejo Global Ambiental');
                        $authorRoleBi = extractBilingual($art['authorRole'] ?? '');
                        $authorImg = $art['authorImg'] ?? '';
                    }

                    $titleBi = extractBilingual($art['title'] ?? '');
                    $excerptBi = isset($art['summary'])
                        ? extractBilingual($art['summary'])
                        : extractBilingual($art['excerpt'] ?? '');

                    $contentEs = '';
                    $contentEn = '';
                    if (!empty($art['blocks']) && is_array($art['blocks'])) {
                        $contentEs = extractBlocksText($art['blocks'], 'es');
                        $contentEn = extractBlocksText($art['blocks'], 'en');
                    }
                    if (empty($contentEs) && isset($art['content'])) {
                        $cBi = extractBilingual($art['content']);
                        $contentEs = $cBi['es'];
                        $contentEn = $cBi['en'];
                    } elseif (empty($contentEs) && !empty($art['paragraphs']) && is_array($art['paragraphs'])) {
                        $esP = [];
                        $enP = [];
                        foreach ($art['paragraphs'] as $p) {
                            $pBi = extractBilingual($p);
                            if (!empty($pBi['es'])) $esP[] = $pBi['es'];
                            if (!empty($pBi['en'])) $enP[] = $pBi['en'];
                        }
                        $contentEs = implode("\n\n", $esP);
                        $contentEn = implode("\n\n", $enP);
                    }

                    $heroImg = $art['image'] ?? ($art['heroImg'] ?? ($art['heroBgImage'] ?? ''));
                    $typeVal = !empty($art['type']) ? (string)$art['type'] : 'noticias';
                    $catLabelBi = extractBilingual($art['category'] ?? '');

                    $readTimeRaw = (string)($art['readTime'] ?? ($art['readTimeMinutes'] ?? 5));
                    $readTimeNum = (int)preg_replace('/[^0-9]/', '', $readTimeRaw) ?: 5;

                    $displayDate = (string)($art['date'] ?? ($art['publishedAt'] ?? ''));
                    $publishedAt = parsePublishedAt($art['publishedAt'] ?? ($art['date'] ?? ''));

                    $insert->execute([
                        ':id'                        => $artId,
                        ':alias'                     => $art['aliasId'] ?? null,
                        ':slug'                      => $art['slug'] ?? $artId,
                        ':title_es'                  => $titleBi['es'],
                        ':title_en'                  => $titleBi['en'],
                        ':excerpt_es'                => $excerptBi['es'],
                        ':excerpt_en'                => $excerptBi['en'],
                        ':content_es'                => $contentEs,
                        ':content_en'                => $contentEn,
                        ':category'                  => $typeVal,
                        ':category_es'               => $catLabelBi['es'],
                        ':category_en'               => $catLabelBi['en'],
                        ':author_name'               => $authorName,
                        ':author_role'               => $authorRoleBi['es'],
                        ':author_role_en'            => $authorRoleBi['en'],
                        ':author_img'                => $authorImg,
                        ':hero_img'                  => $heroImg,
                        ':hero_png'                  => $art['heroPng'] ?? '',
                        ':card_style'                => $art['cardStyle'] ?? 'classic',
                        ':detail_layout'             => $art['detailLayout'] ?? 'classic',
                        ':hero_style'                => $art['heroStyle'] ?? 'solid-beige',
                        ':hero_png_position'         => $art['heroPngPosition'] ?? 'right',
                        ':hero_png_size'             => $art['heroPngSize'] ?? 'md',
                        ':hero_png_opacity'          => isset($art['heroPngOpacity']) ? (float)$art['heroPngOpacity'] : 0.85,
                        ':hero_png_has_beige_overlay'=> !empty($art['heroPngHasBeigeOverlay']) ? 1 : 0,
                        ':hero_png_overlay_opacity'  => isset($art['heroPngOverlayOpacity']) ? (float)$art['heroPngOverlayOpacity'] : 0.25,
                        ':hero_bg_image'             => $art['heroBgImage'] ?? '',
                        ':hero_bg_opacity'           => isset($art['heroBgOpacity']) ? (float)$art['heroBgOpacity'] : 0.30,
                        ':hero_bg_overlay_opacity'   => isset($art['heroBgOverlayOpacity']) ? (float)$art['heroBgOverlayOpacity'] : 0.90,
                        ':display_date'              => $displayDate,
                        ':external_url'              => $art['externalUrl'] ?? '',
                        ':doi'                       => $art['doi'] ?? '',
                        ':journal'                   => $art['journal'] ?? '',
                        ':read_time'                 => $readTimeNum,
                        ':tags'                      => $tags,
                        ':is_featured'               => !empty($art['isFeatured']) ? 1 : 0,
                        ':status'                    => $art['status'] ?? 'published',
                        ':published_at'              => $publishedAt
                    ]);

                    if (!empty($art['blocks']) && is_array($art['blocks'])) {
                        foreach ($art['blocks'] as $bIdx => $blk) {
                            if (!is_array($blk)) continue;
                            $insertBlock->execute([
                                ':article_id'    => $artId,
                                ':block_id'      => $blk['id'] ?? ('block-' . ($bIdx + 1)),
                                ':block_type'    => $blk['type'] ?? 'paragraph',
                                ':block_payload' => json_encode($blk, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
                                ':sort_order'    => $bIdx
                            ]);
                        }
                    }
                }
            }
            break;

        case 'training':
            if (is_array($data)) {
                $org = $data['organizaciones'] ?? [];
                $sub = extractBilingual($org['subtitle'] ?? '');
                $tit = extractBilingual($org['title'] ?? '');
                $des = extractBilingual($org['description'] ?? '');
                $cta = extractBilingual($org['ctaText'] ?? '');
                $statsJson = json_encode($data['stats'] ?? [], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
                $programsJson = json_encode($org['programs'] ?? [], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
                $benefitsJson = json_encode($org['benefits'] ?? [], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
                $calJson = json_encode($data['calendario'] ?? [], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

                $orgStmt = $pdo->prepare("
                    INSERT INTO `cga_training_org_section` (
                        `id`, `subtitle_es`, `subtitle_en`, `title_es`, `title_en`,
                        `description_es`, `description_en`, `cta_text_es`, `cta_text_en`,
                        `stats_json`, `programs_json`, `benefits_json`, `calendario_json`
                    ) VALUES (
                        1, :sub_es, :sub_en, :title_es, :title_en,
                        :desc_es, :desc_en, :cta_es, :cta_en,
                        :stats_j, :progs_j, :bens_j, :cal_j
                    ) ON DUPLICATE KEY UPDATE
                        `subtitle_es` = :sub_es_u, `subtitle_en` = :sub_en_u,
                        `title_es` = :title_es_u, `title_en` = :title_en_u,
                        `description_es` = :desc_es_u, `description_en` = :desc_en_u,
                        `cta_text_es` = :cta_es_u, `cta_text_en` = :cta_en_u,
                        `stats_json` = :stats_ju, `programs_json` = :progs_ju,
                        `benefits_json` = :bens_ju, `calendario_json` = :cal_ju
                ");

                $orgStmt->execute([
                    ':sub_es' => $sub['es'], ':sub_en' => $sub['en'], ':title_es' => $tit['es'], ':title_en' => $tit['en'],
                    ':desc_es' => $des['es'], ':desc_en' => $des['en'], ':cta_es' => $cta['es'], ':cta_en' => $cta['en'],
                    ':stats_j' => $statsJson, ':progs_j' => $programsJson, ':bens_j' => $benefitsJson, ':cal_j' => $calJson,
                    ':sub_es_u' => $sub['es'], ':sub_en_u' => $sub['en'], ':title_es_u' => $tit['es'], ':title_en_u' => $tit['en'],
                    ':desc_es_u' => $des['es'], ':desc_en_u' => $des['en'], ':cta_es_u' => $cta['es'], ':cta_en_u' => $cta['en'],
                    ':stats_ju' => $statsJson, ':progs_ju' => $programsJson, ':bens_ju' => $benefitsJson, ':cal_ju' => $calJson
                ]);

                $types = [
                    'diplomados'    => 'diplomado',
                    'cursos'        => 'curso',
                    'webinars'      => 'webinar',
                    'especialistas' => 'especialista'
                ];
                foreach ($types as $key => $typeVal) {
                    if (isset($data[$key]) && is_array($data[$key])) {
                        $del = $pdo->prepare("DELETE FROM `cga_training_courses` WHERE `type` = :type");
                        $del->execute([':type' => $typeVal]);

                        $insCourse = $pdo->prepare("
                            INSERT INTO `cga_training_courses` (
                                `id`, `type`, `code`, `title_es`, `title_en`, `subtitle_es`, `subtitle_en`,
                                `description_es`, `description_en`, `duration_hours`, `duration_text`, `dates_text`,
                                `target_es`, `target_en`, `modality`, `start_date`, `end_date`,
                                `instructor_name`, `instructor_title`, `badge`, `price`, `currency`, `image`,
                                `extra_data`, `is_active`, `sort_order`
                            ) VALUES (
                                :id, :type, :code, :title_es, :title_en, :subtitle_es, :subtitle_en,
                                :description_es, :description_en, :duration_hours, :duration_text, :dates_text,
                                :target_es, :target_en, :modality, :start_date, :end_date,
                                :instructor_name, :instructor_title, :badge, :price, :currency, :image,
                                :extra_data, 1, :sort
                            )
                        ");

                        foreach ($data[$key] as $idx => $c) {
                            $cTitle = extractBilingual($c['title'] ?? ($c['name'] ?? ''));
                            $cSub = extractBilingual($c['subtitle'] ?? ($c['role'] ?? ''));
                            $cDesc = extractBilingual($c['desc'] ?? ($c['summary'] ?? ($c['expertise'] ?? ($c['description'] ?? ($c['bio'] ?? '')))));
                            $cTarget = extractBilingual($c['target'] ?? '');

                            $durationText = (string)($c['duration'] ?? ($c['hours'] ?? ($c['type'] ?? '')));
                            $datesText = (string)($c['dates'] ?? ($c['date'] ?? ''));
                            $instructor = (string)($c['instructor'] ?? ($c['speaker'] ?? ($c['origin'] ?? ($c['instructorName'] ?? ($c['institution'] ?? '')))));
                            $instructorTitle = (string)($c['credentials'] ?? ($c['instructorTitle'] ?? ''));
                            $durHours = (int)($c['durationHours'] ?? preg_replace('/[^0-9]/', '', $durationText));

                            $insCourse->execute([
                                ':id'               => $c['id'] ?? ($typeVal . '-' . ($idx + 1)),
                                ':type'             => $typeVal,
                                ':code'             => $c['code'] ?? '',
                                ':title_es'         => $cTitle['es'],
                                ':title_en'         => $cTitle['en'],
                                ':subtitle_es'      => $cSub['es'],
                                ':subtitle_en'      => $cSub['en'],
                                ':description_es'   => $cDesc['es'],
                                ':description_en'   => $cDesc['en'],
                                ':duration_hours'   => $durHours,
                                ':duration_text'    => $durationText,
                                ':dates_text'       => $datesText,
                                ':target_es'        => $cTarget['es'],
                                ':target_en'        => $cTarget['en'],
                                ':modality'         => $c['modality'] ?? ($c['type'] ?? 'online'),
                                ':start_date'       => !empty($c['startDate']) ? $c['startDate'] : null,
                                ':end_date'         => !empty($c['endDate']) ? $c['endDate'] : null,
                                ':instructor_name'  => $instructor,
                                ':instructor_title' => $instructorTitle,
                                ':badge'            => $c['badge'] ?? '',
                                ':price'            => (float)($c['price'] ?? 0),
                                ':currency'         => $c['currency'] ?? 'MXN',
                                ':image'            => $c['image'] ?? ($c['img'] ?? ''),
                                ':extra_data'       => json_encode($c, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
                                ':sort'             => $idx
                            ]);
                        }
                    }
                }
            }
            break;

        case 'applications':
            if (is_array($data)) {
                $pdo->exec("DELETE FROM `cga_applications`");
                $insert = $pdo->prepare("
                    INSERT INTO `cga_applications` (
                        `id`, `program_id`, `program_name`, `applicant_name`, `email`,
                        `phone`, `organization`, `country`, `scholarship`, `motivation`, `status`, `notes`, `display_date`
                    ) VALUES (
                        :id, :program_id, :program_name, :name, :email,
                        :phone, :org, :country, :scholarship, :motivation, :status, :notes, :display_date
                    )
                ");

                foreach ($data as $app) {
                    $insert->execute([
                        ':id'           => $app['id'] ?? ('app-' . uniqid()),
                        ':program_id'   => $app['programId'] ?? null,
                        ':program_name' => $app['program'] ?? ($app['programName'] ?? ''),
                        ':name'         => $app['name'] ?? ($app['applicantName'] ?? ''),
                        ':email'        => $app['email'] ?? '',
                        ':phone'        => $app['phone'] ?? '',
                        ':org'          => $app['org'] ?? ($app['organization'] ?? ''),
                        ':country'      => $app['country'] ?? '',
                        ':scholarship'  => $app['scholarship'] ?? 'no',
                        ':motivation'   => $app['motivation'] ?? '',
                        ':status'       => $app['status'] ?? 'Pendiente',
                        ':notes'        => $app['notes'] ?? '',
                        ':display_date' => $app['date'] ?? ($app['createdAt'] ?? '')
                    ]);
                }
            }
            break;

        default:
            $pdo->rollBack();
            jsonResponse(['success' => false, 'error' => "Colección '$collection' no soportada."], 400);
    }

    if ($pdo->inTransaction()) {
        $pdo->commit();
    }
    jsonResponse([
        'success'    => true,
        'collection' => $collection,
        'message'    => "Datos relacionales de '$collection' guardados con éxito en MySQL.",
        'timestamp'  => time()
    ]);
} catch (Exception $e) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }
    jsonResponse([
        'success' => false,
        'error'   => 'Error al persistir datos relacionales: ' . $e->getMessage()
    ], 500);
}
