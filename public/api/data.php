<?php
/**
 * ==============================================================================
 * CONSEJO GLOBAL AMBIENTAL (CGA) — ENDPOINT RELACIONAL DE LECTURA (MYSQL)
 * ==============================================================================
 * Realiza consultas SELECT directas a las tablas relacionales normalizadas
 * y entrega los datos estructurados al frontend con soporte completo bilingüe ES/EN.
 */

require_once __DIR__ . '/config.php';
require_once __DIR__ . '/db.php';

$collection = isset($_GET['collection']) ? trim($_GET['collection']) : 'all';
$pdo = getDb();

function getSiteSettingsRelational($pdo) {
    try {
        $stmt = $pdo->query("SELECT * FROM `cga_site_settings` LIMIT 1");
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        if (!$row) return null;

        // Textos del marquee
        $textStmt = $pdo->query("SELECT * FROM `cga_marquee_texts` ORDER BY `sort_order` ASC, `id` ASC");
        $textRows = $textStmt ? $textStmt->fetchAll(PDO::FETCH_ASSOC) : [];
        $marqueeTexts = [];
        foreach ($textRows as $tr) {
            if (!empty($tr['text_content_en'])) {
                $marqueeTexts[] = ['es' => $tr['text_content'], 'en' => $tr['text_content_en']];
            } else {
                $marqueeTexts[] = $tr['text_content'];
            }
        }

        // Imágenes del marquee
        $imgStmt = $pdo->query("SELECT * FROM `cga_marquee_images` ORDER BY `sort_order` ASC, `id` ASC");
        $imgRows = $imgStmt ? $imgStmt->fetchAll(PDO::FETCH_ASSOC) : [];
        $marqueeImages = [];
        foreach ($imgRows as $ir) {
            $marqueeImages[] = [
                'id'       => (string)$ir['id'],
                'url'      => $ir['image_url'],
                'link'     => $ir['link_url'] ?? '',
                'position' => $ir['crop_position'] ?? 'center'
            ];
        }

        $msgEs = $row['banner_message'] ?? '';
        $msgEn = $row['banner_message_en'] ?? '';
        $ctaEs = $row['banner_cta_text'] ?? '';
        $ctaEn = $row['banner_cta_text_en'] ?? '';

        return [
            'banner' => [
                'enabled'           => (bool)$row['banner_enabled'],
                'bannerStyle'       => $row['banner_style'],
                'message'           => ['es' => $msgEs, 'en' => $msgEn],
                'showCta'           => (bool)$row['banner_show_cta'],
                'ctaText'           => ['es' => $ctaEs, 'en' => $ctaEn],
                'ctaLink'           => $row['banner_cta_link'],
                'theme'             => $row['banner_theme'],
                'bgColor'           => $row['banner_bg_color'],
                'textColor'         => $row['banner_text_color'],
                'gradientEnabled'   => (bool)$row['banner_gradient_enabled'],
                'gradientDirection' => $row['banner_gradient_direction'],
                'gradientFrom'      => $row['banner_gradient_from'],
                'gradientTo'        => $row['banner_gradient_to'],
                'marqueeTexts'      => $marqueeTexts,
                'marqueeSpeed'      => (int)$row['banner_marquee_speed'],
                'marqueeImages'     => $marqueeImages,
                'imageHeight'       => (int)$row['banner_image_height']
            ]
        ];
    } catch (Exception $e) {
        return null;
    }
}

function getAlliancesRelational($pdo) {
    try {
        $stmt = $pdo->query("SELECT * FROM `cga_alliances` ORDER BY `sort_order` ASC, `id` ASC");
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
        $alliances = [];
        foreach ($rows as $r) {
            $tagEn = $r['tag_en'] ?? '';
            $alliances[] = [
                'id'        => $r['id'],
                'name'      => $r['name'],
                'shortName' => $r['short_name'],
                'acronym'   => $r['acronym'],
                'type'      => $r['type'],
                'scope'     => ['es' => $r['scope_es'], 'en' => $r['scope_en']],
                'role'      => ['es' => $r['role_es'], 'en' => $r['role_en']],
                'tag'       => !empty($tagEn) ? ['es' => $r['tag'], 'en' => $tagEn] : $r['tag'],
                'logo'      => $r['logo'],
                'website'   => $r['website']
            ];
        }
        return $alliances;
    } catch (Exception $e) {
        return [];
    }
}

function getGovernanceRelational($pdo) {
    try {
        $stmt = $pdo->query("SELECT * FROM `cga_governance` ORDER BY `sort_order` ASC, `id` ASC");
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

        $respStmt = $pdo->query("SELECT `governance_id`, `responsibility_es`, `responsibility_en` FROM `cga_governance_responsibilities` ORDER BY `sort_order` ASC, `id` ASC");
        $allResp = $respStmt->fetchAll(PDO::FETCH_ASSOC);
        $respByMember = [];
        foreach ($allResp as $rp) {
            $respByMember[$rp['governance_id']][] = [
                'es' => $rp['responsibility_es'],
                'en' => $rp['responsibility_en']
            ];
        }

        $members = [];
        foreach ($rows as $r) {
            $id = $r['id'];
            $members[] = [
                'id'               => $id,
                'num'              => $r['num'] ?? '',
                'name'             => $r['name'],
                'role'             => ['es' => $r['role_es'] ?? '', 'en' => $r['role_en'] ?? ''],
                'displayRole'      => ['es' => $r['display_role_es'] ?? '', 'en' => $r['display_role_en'] ?? ''],
                'category'         => $r['category'] ?? 'consejeria',
                'tag'              => ['es' => $r['tag_es'] ?? '', 'en' => $r['tag_en'] ?? ''],
                'area'             => ['es' => $r['area_es'] ?? '', 'en' => $r['area_en'] ?? ''],
                'country'          => ['es' => $r['country_es'] ?? '', 'en' => $r['country_en'] ?? ''],
                'img'              => $r['img'] ?? '',
                'bio'              => ['es' => $r['bio_es'] ?? '', 'en' => $r['bio_en'] ?? ''],
                'quote'            => ['es' => $r['quote_es'] ?? '', 'en' => $r['quote_en'] ?? ''],
                'responsibilities' => isset($respByMember[$id]) ? $respByMember[$id] : [],
                'social'           => [
                    'email'     => $r['email'] ?? '',
                    'linkedin'  => $r['linkedin'] ?? '',
                    'whatsapp'  => $r['whatsapp'] ?? '',
                    'phoneMx'   => $r['phone_mx'] ?? '',
                    'phoneCa'   => $r['phone_ca'] ?? '',
                    'facebook'  => $r['facebook'] ?? '',
                    'instagram' => $r['instagram'] ?? '',
                    'twitter'   => $r['twitter'] ?? ''
                ]
            ];
        }
        return $members;
    } catch (Exception $e) {
        return [];
    }
}

function getPopupsRelational($pdo) {
    try {
        try {
            $stmt = $pdo->query("SELECT * FROM `cga_popups` ORDER BY `sort_order` ASC, `id` ASC");
        } catch (Exception $e) {
            $stmt = $pdo->query("SELECT * FROM `cga_popups` ORDER BY `id` ASC");
        }
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
        $popups = [];
        foreach ($rows as $r) {
            $item = [
                'id'                   => $r['id'],
                'name'                 => $r['name'],
                'enabled'              => (bool)$r['enabled'],
                'designType'           => $r['design_type'],
                'targetRoute'          => $r['target_route'],
                'triggerType'          => $r['trigger_type'],
                'triggerDelaySeconds'  => (int)$r['trigger_delay_seconds'],
                'triggerScrollPercent' => (int)$r['trigger_scroll_percent'],
                'hasCtaButton'         => (bool)$r['has_cta_button'],
                'title'                => ['es' => $r['title'] ?? '', 'en' => $r['title_en'] ?? ''],
                'subtitle'             => ['es' => $r['subtitle'] ?? '', 'en' => $r['subtitle_en'] ?? ''],
                'message'              => ['es' => $r['message'] ?? '', 'en' => $r['message_en'] ?? ''],
                'image'                => $r['image'],
                'pngElement'           => $r['png_element'],
                'highlightBadge'       => ['es' => $r['highlight_badge'] ?? '', 'en' => $r['highlight_badge_en'] ?? ''],
                'ctaText'              => ['es' => $r['cta_text'] ?? '', 'en' => $r['cta_text_en'] ?? ''],
                'ctaLink'              => $r['cta_link'],
                'secondaryCtaText'     => ['es' => $r['secondary_cta_text'] ?? '', 'en' => $r['secondary_cta_text_en'] ?? ''],
                'secondaryCtaLink'     => $r['secondary_cta_link'],
                'cornerPosition'       => $r['corner_position'],
                'oncePerSession'       => (bool)$r['once_per_session']
            ];
            if (!empty($r['bg_type'])) $item['bgType'] = $r['bg_type'];
            if (!empty($r['bg_color'])) $item['bgColor'] = $r['bg_color'];
            if (isset($r['has_gradient'])) $item['hasGradient'] = (bool)$r['has_gradient'];
            if (!empty($r['gradient_secondary_color'])) $item['gradientSecondaryColor'] = $r['gradient_secondary_color'];
            if (!empty($r['gradient_direction'])) $item['gradientDirection'] = $r['gradient_direction'];
            if (!empty($r['bg_image'])) $item['bgImage'] = $r['bg_image'];
            if (isset($r['bg_opacity'])) $item['bgOpacity'] = (int)$r['bg_opacity'];
            if (!empty($r['bg_filter'])) $item['bgFilter'] = $r['bg_filter'];
            if (!empty($r['bg_overlay'])) $item['bgOverlay'] = $r['bg_overlay'];
            if (!empty($r['element_position'])) $item['elementPosition'] = $r['element_position'];
            if (!empty($r['element_size'])) $item['elementSize'] = $r['element_size'];
            if (isset($r['element_opacity'])) $item['elementOpacity'] = (int)$r['element_opacity'];
            if (!empty($r['element_filter'])) $item['elementFilter'] = $r['element_filter'];

            $popups[] = $item;
        }
        return $popups;
    } catch (Exception $e) {
        return [];
    }
}

function getArticlesRelational($pdo) {
    try {
        $stmt = $pdo->query("SELECT * FROM `cga_articles` ORDER BY `published_at` DESC, `created_at` DESC");
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Cargar bloques modulares si existe la tabla cga_article_blocks
        $blocksByArticle = [];
        try {
            $bStmt = $pdo->query("SELECT * FROM `cga_article_blocks` ORDER BY `sort_order` ASC, `id` ASC");
            if ($bStmt) {
                foreach ($bStmt->fetchAll(PDO::FETCH_ASSOC) as $bRow) {
                    $decoded = json_decode($bRow['block_payload'], true);
                    if (is_array($decoded)) {
                        $blocksByArticle[$bRow['article_id']][] = $decoded;
                    }
                }
            }
        } catch (Exception $e) {
            // La tabla aún no existe en instalaciones previas
        }

        $typeLabels = [
            'noticias'      => ['es' => 'Noticias', 'en' => 'News'],
            'eventos'       => ['es' => 'Eventos', 'en' => 'Events'],
            'opinion'       => ['es' => 'Opinión', 'en' => 'Opinion'],
            'dialogos'      => ['es' => 'Diálogos', 'en' => 'Dialogues'],
            'publicaciones' => ['es' => 'Publicaciones', 'en' => 'Publications'],
        ];
        $knownTypes = array_keys($typeLabels);

        $articles = [];
        foreach ($rows as $r) {
            $excerpt = ['es' => $r['excerpt_es'] ?? '', 'en' => $r['excerpt_en'] ?? ''];
            $content = ['es' => $r['content_es'] ?? '', 'en' => $r['content_en'] ?? ''];

            $paragraphs = [];
            if (!empty($r['content_es']) || !empty($r['content_en'])) {
                $esList = !empty($r['content_es']) ? explode("\n\n", $r['content_es']) : [''];
                $enList = !empty($r['content_en']) ? explode("\n\n", $r['content_en']) : [''];
                $maxP = max(count($esList), count($enList));
                for ($pi = 0; $pi < $maxP; $pi++) {
                    $paragraphs[] = [
                        'es' => $esList[$pi] ?? '',
                        'en' => $enList[$pi] ?? ''
                    ];
                }
            }
            if (empty($paragraphs)) {
                $paragraphs = [['es' => '', 'en' => '']];
            }

            $rawCategory = $r['category'] ?? 'noticias';
            $isKnownType = in_array(strtolower($rawCategory), $knownTypes);
            $resolvedType = $isKnownType ? strtolower($rawCategory) : 'noticias';
            $catEs = !empty($r['category_es']) ? $r['category_es'] : ($isKnownType ? $typeLabels[$resolvedType]['es'] : $rawCategory);
            $catEn = !empty($r['category_en']) ? $r['category_en'] : ($isKnownType ? $typeLabels[$resolvedType]['en'] : $catEs);

            $img = !empty($r['hero_img']) ? $r['hero_img'] : '';
            $readTimeMin = (int)($r['read_time_minutes'] ?? 5) ?: 5;
            $artId = $r['id'];

            $articles[] = [
                'id'                     => $artId,
                'aliasId'                => $r['alias_id'],
                'slug'                   => $r['slug'],
                'title'                  => ['es' => $r['title_es'] ?? '', 'en' => $r['title_en'] ?? ''],
                'excerpt'                => $excerpt,
                'summary'                => $excerpt,
                'content'                => $content,
                'paragraphs'             => $paragraphs,
                'blocks'                 => $blocksByArticle[$artId] ?? null,
                'category'               => ['es' => $catEs, 'en' => $catEn],
                'type'                   => $resolvedType,
                'author'                 => $r['author_name'],
                'authorName'             => $r['author_name'],
                'authorRole'             => ['es' => $r['author_role'] ?? '', 'en' => $r['author_role_en'] ?? ($r['author_role'] ?? '')],
                'authorImg'              => $r['author_img'],
                'image'                  => $img,
                'heroImg'                => $img,
                'heroBgImage'            => !empty($r['hero_bg_image']) ? $r['hero_bg_image'] : $img,
                'heroPng'                => $r['hero_png'] ?? '/imagenes/Rama 2.svg',
                'cardStyle'              => !empty($r['card_style']) ? $r['card_style'] : 'classic',
                'detailLayout'           => !empty($r['detail_layout']) ? $r['detail_layout'] : 'classic',
                'heroStyle'              => !empty($r['hero_style']) ? $r['hero_style'] : 'solid-beige',
                'heroPngPosition'        => !empty($r['hero_png_position']) ? $r['hero_png_position'] : 'right',
                'heroPngSize'            => !empty($r['hero_png_size']) ? $r['hero_png_size'] : 'md',
                'heroPngOpacity'         => isset($r['hero_png_opacity']) ? (float)$r['hero_png_opacity'] : 0.85,
                'heroPngHasBeigeOverlay' => !empty($r['hero_png_has_beige_overlay']),
                'heroPngOverlayOpacity'  => isset($r['hero_png_overlay_opacity']) ? (float)$r['hero_png_overlay_opacity'] : 0.25,
                'heroBgOpacity'          => isset($r['hero_bg_opacity']) ? (float)$r['hero_bg_opacity'] : 0.30,
                'heroBgOverlayOpacity'   => isset($r['hero_bg_overlay_opacity']) ? (float)$r['hero_bg_overlay_opacity'] : 0.90,
                'externalUrl'            => !empty($r['external_url']) ? $r['external_url'] : ((!empty($r['slug']) && strpos($r['slug'], 'http') === 0) ? $r['slug'] : ''),
                'doi'                    => !empty($r['doi']) ? $r['doi'] : ((!empty($r['slug']) && strpos($r['slug'], '10.') !== false && preg_match('/(10\.\d{4,9}\/[-._;()\/:A-Z0-9]+)/i', $r['slug'], $m)) ? $m[1] : ''),
                'journal'                => !empty($r['journal']) ? $r['journal'] : '',
                'readTime'               => $readTimeMin . ' min de lectura',
                'tags'                   => !empty($r['tags']) ? explode(',', $r['tags']) : [],
                'isFeatured'             => !empty($r['is_featured']),
                'status'                 => $r['status'],
                'date'                   => !empty($r['display_date']) ? $r['display_date'] : ($r['published_at'] ?? ''),
                'publishedAt'            => $r['published_at'],
                'createdAt'              => $r['created_at'],
                'updatedAt'              => $r['updated_at']
            ];
        }
        return $articles;
    } catch (Exception $e) {
        return [];
    }
}

function getTrainingRelational($pdo) {
    try {
        $orgStmt = $pdo->query("SELECT * FROM `cga_training_org_section` LIMIT 1");
        $orgRow = $orgStmt ? $orgStmt->fetch(PDO::FETCH_ASSOC) : null;

        $stats = $orgRow && !empty($orgRow['stats_json']) ? json_decode($orgRow['stats_json'], true) : [];
        $programs = $orgRow && !empty($orgRow['programs_json']) ? json_decode($orgRow['programs_json'], true) : [];
        $benefits = $orgRow && !empty($orgRow['benefits_json']) ? json_decode($orgRow['benefits_json'], true) : [];
        $calendario = $orgRow && !empty($orgRow['calendario_json']) ? json_decode($orgRow['calendario_json'], true) : [];

        $organizaciones = $orgRow ? [
            'subtitle'    => ['es' => $orgRow['subtitle_es'] ?? '', 'en' => $orgRow['subtitle_en'] ?? ''],
            'title'       => ['es' => $orgRow['title_es'] ?? '', 'en' => $orgRow['title_en'] ?? ''],
            'description' => ['es' => $orgRow['description_es'] ?? '', 'en' => $orgRow['description_en'] ?? ''],
            'ctaText'     => ['es' => $orgRow['cta_text_es'] ?? '', 'en' => $orgRow['cta_text_en'] ?? ''],
            'programs'    => is_array($programs) ? $programs : [],
            'benefits'    => is_array($benefits) ? $benefits : []
        ] : null;

        $coursesStmt = $pdo->query("SELECT * FROM `cga_training_courses` WHERE `is_active` = 1 ORDER BY `sort_order` ASC");
        $coursesRows = $coursesStmt ? $coursesStmt->fetchAll(PDO::FETCH_ASSOC) : [];

        $diplomados = [];
        $cursos = [];
        $webinars = [];
        $especialistas = [];

        foreach ($coursesRows as $c) {
            $extra = !empty($c['extra_data']) ? json_decode($c['extra_data'], true) : null;
            $baseTitle = ['es' => $c['title_es'] ?? '', 'en' => $c['title_en'] ?? ''];
            $baseDesc = ['es' => $c['description_es'] ?? '', 'en' => $c['description_en'] ?? ''];

            if ($c['type'] === 'diplomado') {
                $item = is_array($extra) ? $extra : [];
                $item['id'] = $c['id'];
                $item['title'] = $item['title'] ?? $baseTitle;
                $item['desc'] = $item['desc'] ?? $baseDesc;
                $item['duration'] = $item['duration'] ?? ($c['duration_text'] ?? '');
                $item['dates'] = $item['dates'] ?? ($c['dates_text'] ?? '');
                $item['badge'] = $item['badge'] ?? ($c['badge'] ?? '');
                $item['target'] = $item['target'] ?? ['es' => $c['target_es'] ?? '', 'en' => $c['target_en'] ?? ''];
                $diplomados[] = $item;
            } elseif ($c['type'] === 'curso') {
                $item = is_array($extra) ? $extra : [];
                $item['id'] = $c['id'];
                $item['title'] = $item['title'] ?? $baseTitle;
                $item['desc'] = $item['desc'] ?? $baseDesc;
                $item['hours'] = $item['hours'] ?? ($c['duration_text'] ?? '');
                $item['dates'] = $item['dates'] ?? ($c['dates_text'] ?? '');
                $item['instructor'] = $item['instructor'] ?? ($c['instructor_name'] ?? '');
                $cursos[] = $item;
            } elseif ($c['type'] === 'webinar') {
                $item = is_array($extra) ? $extra : [];
                $item['id'] = $c['id'];
                $item['title'] = $item['title'] ?? $baseTitle;
                $item['summary'] = $item['summary'] ?? $baseDesc;
                $item['speaker'] = $item['speaker'] ?? ($c['instructor_name'] ?? '');
                $item['date'] = $item['date'] ?? ($c['dates_text'] ?? '');
                $item['type'] = $item['type'] ?? ($c['duration_text'] ?? ($c['modality'] ?? ''));
                $webinars[] = $item;
            } elseif ($c['type'] === 'especialista') {
                $item = is_array($extra) ? $extra : [];
                $item['id'] = $c['id'];
                $item['name'] = $item['name'] ?? ($c['title_es'] ?? '');
                $item['origin'] = $item['origin'] ?? ($c['instructor_name'] ?? '');
                $item['role'] = $item['role'] ?? ['es' => $c['subtitle_es'] ?? '', 'en' => $c['subtitle_en'] ?? ''];
                $item['credentials'] = $item['credentials'] ?? ($c['instructor_title'] ?? '');
                $item['expertise'] = $item['expertise'] ?? $baseDesc;
                $especialistas[] = $item;
            }
        }

        return [
            'stats'          => is_array($stats) ? $stats : [],
            'organizaciones' => $organizaciones,
            'diplomados'     => $diplomados,
            'cursos'         => $cursos,
            'webinars'       => $webinars,
            'especialistas'  => $especialistas,
            'calendario'     => is_array($calendario) ? $calendario : []
        ];
    } catch (Exception $e) {
        return [];
    }
}

function getApplicationsRelational($pdo) {
    try {
        $stmt = $pdo->query("SELECT * FROM `cga_applications` ORDER BY `created_at` DESC");
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
        $apps = [];
        foreach ($rows as $r) {
            $apps[] = [
                'id'            => $r['id'],
                'programId'     => $r['program_id'],
                'program'       => $r['program_name'],
                'programName'   => $r['program_name'],
                'applicantName' => $r['applicant_name'],
                'name'          => $r['applicant_name'],
                'email'         => $r['email'],
                'phone'         => $r['phone'],
                'org'           => $r['organization'],
                'organization'  => $r['organization'],
                'country'       => $r['country'],
                'scholarship'   => $r['scholarship'] ?? 'no',
                'motivation'    => $r['motivation'],
                'status'        => $r['status'],
                'notes'         => $r['notes'],
                'date'          => !empty($r['display_date']) ? $r['display_date'] : $r['created_at'],
                'createdAt'     => $r['created_at']
            ];
        }
        return $apps;
    } catch (Exception $e) {
        return [];
    }
}

try {
    if ($collection === 'all') {
        $response = [
            'success'           => true,
            'source'            => 'mysql_relational',
            'timestamp'         => time(),
            'siteSettings'      => getSiteSettingsRelational($pdo),
            'alliances'         => getAlliancesRelational($pdo),
            'governanceMembers' => getGovernanceRelational($pdo),
            'popups'            => getPopupsRelational($pdo),
            'articles'          => getArticlesRelational($pdo),
            'trainingData'      => getTrainingRelational($pdo),
            'applications'      => getApplicationsRelational($pdo)
        ];
        jsonResponse($response);
    }

    switch ($collection) {
        case 'settings':
            jsonResponse(['success' => true, 'data' => getSiteSettingsRelational($pdo)]);
        case 'alliances':
            jsonResponse(['success' => true, 'data' => getAlliancesRelational($pdo)]);
        case 'governance':
            jsonResponse(['success' => true, 'data' => getGovernanceRelational($pdo)]);
        case 'popups':
            jsonResponse(['success' => true, 'data' => getPopupsRelational($pdo)]);
        case 'articles':
            jsonResponse(['success' => true, 'data' => getArticlesRelational($pdo)]);
        case 'training':
            jsonResponse(['success' => true, 'data' => getTrainingRelational($pdo)]);
        case 'applications':
            jsonResponse(['success' => true, 'data' => getApplicationsRelational($pdo)]);
        default:
            jsonResponse(['success' => false, 'error' => "Colección '{$collection}' no reconocida"], 404);
    }
} catch (Exception $e) {
    jsonResponse([
        'success' => false,
        'error'   => 'Error en consulta relacional: ' . $e->getMessage()
    ], 500);
}
