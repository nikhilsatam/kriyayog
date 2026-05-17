<?php
if (!defined('ABSPATH')) exit;

/**
 * MJKYP Customizer — editable header / footer / branding controls.
 * All controls live in Appearance → Customize → MJKYP — Sanctuary.
 */

function mjkyp_customize_register($wp_customize) {

    // ── Panel ──────────────────────────────────────────────────
    $wp_customize->add_panel('mjkyp_panel', [
        'title'       => __('MJKYP — Sanctuary', 'mjkyp'),
        'description' => __('Edit the floating navbar, footer, and brand palette of the MJKYP Digital Sanctuary theme.', 'mjkyp'),
        'priority'    => 30,
    ]);

    // ── Section: Header ───────────────────────────────────────
    $wp_customize->add_section('mjkyp_header', [
        'title'    => __('Header & Navbar', 'mjkyp'),
        'panel'    => 'mjkyp_panel',
        'priority' => 10,
        'description' => __('Tip: upload your logo under Site Identity. Assign menus under Appearance → Menus (Primary + Footer locations).', 'mjkyp'),
    ]);

    $wp_customize->add_setting('mjkyp_logo_height', ['default' => 44, 'sanitize_callback' => 'absint', 'transport' => 'postMessage']);
    $wp_customize->add_control('mjkyp_logo_height', [
        'label' => __('Logo height (px)', 'mjkyp'),
        'section' => 'mjkyp_header',
        'type' => 'number',
        'input_attrs' => ['min' => 24, 'max' => 120, 'step' => 1],
    ]);

    $wp_customize->add_setting('mjkyp_show_brand_text', ['default' => true, 'sanitize_callback' => 'mjkyp_sanitize_bool', 'transport' => 'refresh']);
    $wp_customize->add_control('mjkyp_show_brand_text', [
        'label' => __('Show site name next to logo', 'mjkyp'),
        'section' => 'mjkyp_header',
        'type' => 'checkbox',
    ]);

    $wp_customize->add_setting('mjkyp_brand_tagline', ['default' => '', 'sanitize_callback' => 'sanitize_text_field', 'transport' => 'postMessage']);
    $wp_customize->add_control('mjkyp_brand_tagline', [
        'label' => __('Brand subtitle (under site name)', 'mjkyp'),
        'description' => __('Defaults to your site tagline if blank.', 'mjkyp'),
        'section' => 'mjkyp_header',
        'type' => 'text',
    ]);

    $wp_customize->add_setting('mjkyp_header_variant', ['default' => 'floating', 'sanitize_callback' => 'mjkyp_sanitize_variant', 'transport' => 'refresh']);
    $wp_customize->add_control('mjkyp_header_variant', [
        'label' => __('Header style', 'mjkyp'),
        'section' => 'mjkyp_header',
        'type' => 'radio',
        'choices' => [
            'floating' => __('Floating glass (transparent over hero, solid on scroll)', 'mjkyp'),
            'solid'    => __('Always solid', 'mjkyp'),
            'minimal'  => __('Minimal (no background, thin border on scroll)', 'mjkyp'),
        ],
    ]);

    $wp_customize->add_setting('mjkyp_cta_show', ['default' => true, 'sanitize_callback' => 'mjkyp_sanitize_bool', 'transport' => 'refresh']);
    $wp_customize->add_control('mjkyp_cta_show', [
        'label' => __('Show CTA button in navbar', 'mjkyp'),
        'section' => 'mjkyp_header',
        'type' => 'checkbox',
    ]);

    $wp_customize->add_setting('mjkyp_cta_label', ['default' => __('Join Satsang', 'mjkyp'), 'sanitize_callback' => 'sanitize_text_field', 'transport' => 'postMessage']);
    $wp_customize->add_control('mjkyp_cta_label', [
        'label' => __('CTA label', 'mjkyp'),
        'section' => 'mjkyp_header',
        'type' => 'text',
        'active_callback' => function () { return (bool) get_theme_mod('mjkyp_cta_show', true); },
    ]);

    $wp_customize->add_setting('mjkyp_cta_url', ['default' => home_url('/events/'), 'sanitize_callback' => 'esc_url_raw']);
    $wp_customize->add_control('mjkyp_cta_url', [
        'label' => __('CTA URL', 'mjkyp'),
        'section' => 'mjkyp_header',
        'type' => 'url',
        'active_callback' => function () { return (bool) get_theme_mod('mjkyp_cta_show', true); },
    ]);

    // ── Section: Footer ───────────────────────────────────────
    $wp_customize->add_section('mjkyp_footer', [
        'title'    => __('Footer', 'mjkyp'),
        'panel'    => 'mjkyp_panel',
        'priority' => 20,
    ]);

    $wp_customize->add_setting('mjkyp_footer_quote', ['default' => __('The Self you are searching for is already breathing you.', 'mjkyp'), 'sanitize_callback' => 'wp_kses_post', 'transport' => 'postMessage']);
    $wp_customize->add_control('mjkyp_footer_quote', [
        'label' => __('Footer quote', 'mjkyp'),
        'section' => 'mjkyp_footer',
        'type' => 'textarea',
    ]);

    $wp_customize->add_setting('mjkyp_footer_quote_author', ['default' => __('Abhijitnath Dada', 'mjkyp'), 'sanitize_callback' => 'sanitize_text_field', 'transport' => 'postMessage']);
    $wp_customize->add_control('mjkyp_footer_quote_author', [
        'label' => __('Quote attribution', 'mjkyp'),
        'section' => 'mjkyp_footer',
        'type' => 'text',
    ]);

    $wp_customize->add_setting('mjkyp_footer_mantra', ['default' => 'सर्वे भवन्तु सुखिनः', 'sanitize_callback' => 'sanitize_text_field', 'transport' => 'postMessage']);
    $wp_customize->add_control('mjkyp_footer_mantra', [
        'label' => __('Sanskrit mantra (footer bottom)', 'mjkyp'),
        'section' => 'mjkyp_footer',
        'type' => 'text',
    ]);

    $wp_customize->add_setting('mjkyp_footer_copyright', ['default' => '', 'sanitize_callback' => 'wp_kses_post', 'transport' => 'postMessage']);
    $wp_customize->add_control('mjkyp_footer_copyright', [
        'label' => __('Copyright line', 'mjkyp'),
        'description' => __('Leave blank for auto: © {year} {site name}. Offered in service.', 'mjkyp'),
        'section' => 'mjkyp_footer',
        'type' => 'textarea',
    ]);

    // ── Section: Brand Palette ────────────────────────────────
    $wp_customize->add_section('mjkyp_palette', [
        'title'    => __('Brand Palette', 'mjkyp'),
        'panel'    => 'mjkyp_panel',
        'priority' => 30,
        'description' => __('Override the saffron / gold / ink colors. Affects both the theme and the MJKYP Elementor widgets.', 'mjkyp'),
    ]);

    $colors = [
        'saffron' => ['#d2391a', __('Saffron (primary accent)', 'mjkyp')],
        'gold'    => ['#FFCF00', __('Gold (highlight)', 'mjkyp')],
        'ink'     => ['#1B1410', __('Ink (deep text)', 'mjkyp')],
        'cream'   => ['#FAF5EB', __('Cream (background)', 'mjkyp')],
    ];
    foreach ($colors as $key => $val) {
        $wp_customize->add_setting('mjkyp_color_' . $key, ['default' => $val[0], 'sanitize_callback' => 'sanitize_hex_color', 'transport' => 'postMessage']);
        $wp_customize->add_control(new WP_Customize_Color_Control($wp_customize, 'mjkyp_color_' . $key, [
            'label'   => $val[1],
            'section' => 'mjkyp_palette',
        ]));
    }

    // ── Section: Social Links ─────────────────────────────────
    $wp_customize->add_section('mjkyp_social', [
        'title'    => __('Social Links', 'mjkyp'),
        'panel'    => 'mjkyp_panel',
        'priority' => 40,
    ]);
    $socials = [
        'whatsapp'  => ['https://wa.me/919999999999',                       __('WhatsApp URL', 'mjkyp')],
        'youtube'   => ['https://www.youtube.com/@KriyaYogiAbhijitnath',    __('YouTube URL', 'mjkyp')],
        'instagram' => ['https://www.instagram.com/kriyayogiabhijitnath',   __('Instagram URL', 'mjkyp')],
        'facebook'  => ['',                                                  __('Facebook URL', 'mjkyp')],
        'email'     => ['sanctuary@mjkyp.org',                               __('Email address', 'mjkyp')],
    ];
    foreach ($socials as $key => $val) {
        $wp_customize->add_setting('mjkyp_social_' . $key, ['default' => $val[0], 'sanitize_callback' => $key === 'email' ? 'sanitize_email' : 'esc_url_raw', 'transport' => 'postMessage']);
        $wp_customize->add_control('mjkyp_social_' . $key, [
            'label'   => $val[1],
            'section' => 'mjkyp_social',
            'type'    => $key === 'email' ? 'email' : 'url',
        ]);
    }
}
add_action('customize_register', 'mjkyp_customize_register');

// ── Sanitizers ────────────────────────────────────────────────
function mjkyp_sanitize_bool($v) { return (bool) $v; }
function mjkyp_sanitize_variant($v) { return in_array($v, ['floating', 'solid', 'minimal'], true) ? $v : 'floating'; }

// ── Live preview JS ────────────────────────────────────────────
function mjkyp_customize_preview_js() {
    wp_enqueue_script('mjkyp-customizer-preview', MJKYP_URI . '/assets/js/customizer-preview.js', ['customize-preview'], MJKYP_VERSION, true);
}
add_action('customize_preview_init', 'mjkyp_customize_preview_js');

// ── Dynamic CSS from Customizer ────────────────────────────────
function mjkyp_dynamic_styles() {
    $saffron = get_theme_mod('mjkyp_color_saffron', '#d2391a');
    $gold    = get_theme_mod('mjkyp_color_gold',    '#FFCF00');
    $ink     = get_theme_mod('mjkyp_color_ink',     '#1B1410');
    $cream   = get_theme_mod('mjkyp_color_cream',   '#FAF5EB');
    $logoH   = (int) get_theme_mod('mjkyp_logo_height', 44);
    $variant = get_theme_mod('mjkyp_header_variant', 'floating');

    $rgb = function($hex) {
        $hex = ltrim($hex, '#');
        if (strlen($hex) === 3) $hex = $hex[0].$hex[0].$hex[1].$hex[1].$hex[2].$hex[2];
        return sprintf('%d,%d,%d', hexdec(substr($hex,0,2)), hexdec(substr($hex,2,2)), hexdec(substr($hex,4,2)));
    };

    $css = ':root{
        --mjkyp-saffron:' . esc_attr($saffron) . ';
        --mjkyp-saffron-rgb:' . $rgb($saffron) . ';
        --mjkyp-gold:' . esc_attr($gold) . ';
        --mjkyp-ink:' . esc_attr($ink) . ';
        --mjkyp-cream:' . esc_attr($cream) . ';
    }
    .mjkyp-brand-link .custom-logo, .mjkyp-brand-mark img, .mjkyp-brand-mark svg{ max-height:' . $logoH . 'px; width:auto; height:auto; }
    .mjkyp-brand-mark{ width:' . ($logoH + 2) . 'px; height:' . ($logoH + 2) . 'px; }
    ';

    if ($variant === 'solid') {
        $css .= '.mjkyp-nav{background:rgba(255,252,246,.95) !important;backdrop-filter:blur(14px) saturate(140%);border:1px solid rgba(' . $rgb($saffron) . ',.15)}';
    } elseif ($variant === 'minimal') {
        $css .= '.mjkyp-body.scrolled .mjkyp-nav{background:transparent !important;border-bottom:1px solid rgba(' . $rgb($saffron) . ',.2);box-shadow:none !important;border-radius:0}';
    }

    echo "<style id=\"mjkyp-dynamic\">{$css}</style>\n";
}
add_action('wp_head', 'mjkyp_dynamic_styles', 100);

// ── Welcome admin notice ───────────────────────────────────────
function mjkyp_welcome_notice() {
    if (!current_user_can('edit_theme_options')) return;
    if (get_option('mjkyp_welcome_dismissed')) return;
    $screen = get_current_screen();
    if (!$screen) return;
    $on_welcome_page = ($screen->id === 'appearance_page_mjkyp-welcome');
    if ($on_welcome_page) return;
    if ($screen->id === 'dashboard' || strpos($screen->id, 'theme') !== false || strpos($screen->id, 'nav-menus') !== false) {
        $logo_set = has_custom_logo();
        $menu_set = has_nav_menu('primary');
        $any_pages = (bool) get_page_by_path('home');
        ?>
        <div class="notice notice-info is-dismissible" id="mjkyp-welcome">
          <h3 style="margin:.6em 0 .3em">🪷 <?php esc_html_e('Welcome to MJKYP — Digital Sanctuary', 'mjkyp'); ?></h3>
          <?php if (!$any_pages) : ?>
            <p><strong><?php esc_html_e('Quick start:', 'mjkyp'); ?></strong> <?php esc_html_e('Install all sample pages, posts and menus with one click.', 'mjkyp'); ?></p>
            <p><a class="button button-primary button-large" href="<?php echo esc_url(admin_url('themes.php?page=mjkyp-welcome')); ?>">⚡ <?php esc_html_e('Open MJKYP Setup', 'mjkyp'); ?></a></p>
          <?php else : ?>
            <p><?php esc_html_e('Three quick checkpoints:', 'mjkyp'); ?></p>
            <ol style="margin-left:1.4em">
              <li><a href="<?php echo esc_url(admin_url('customize.php?autofocus[section]=title_tagline')); ?>"><?php esc_html_e('Upload your logo', 'mjkyp'); ?></a> <?php echo $logo_set ? '<span style="color:#22863a">✓</span>' : ''; ?></li>
              <li><a href="<?php echo esc_url(admin_url('nav-menus.php')); ?>"><?php esc_html_e('Edit menus', 'mjkyp'); ?></a> <?php echo $menu_set ? '<span style="color:#22863a">✓ assigned</span>' : ''; ?></li>
              <li><a href="<?php echo esc_url(admin_url('customize.php?autofocus[panel]=mjkyp_panel')); ?>"><?php esc_html_e('Tune header, footer &amp; colors', 'mjkyp'); ?></a></li>
            </ol>
            <p><a class="button" href="<?php echo esc_url(admin_url('themes.php?page=mjkyp-welcome')); ?>"><?php esc_html_e('Open MJKYP Setup', 'mjkyp'); ?></a> <a class="button" href="<?php echo esc_url(wp_nonce_url(admin_url('?mjkyp_welcome_dismiss=1'), 'mjkyp_welcome')); ?>"><?php esc_html_e('Dismiss', 'mjkyp'); ?></a></p>
          <?php endif; ?>
        </div>
        <?php
    }
}
add_action('admin_notices', 'mjkyp_welcome_notice');

function mjkyp_welcome_dismiss() {
    if (isset($_GET['mjkyp_welcome_dismiss']) && current_user_can('edit_theme_options') && check_admin_referer('mjkyp_welcome')) {
        update_option('mjkyp_welcome_dismissed', 1);
        wp_safe_redirect(admin_url());
        exit;
    }
}
add_action('admin_init', 'mjkyp_welcome_dismiss');

// ── Helper accessors ───────────────────────────────────────────
function mjkyp_get_social($key, $default = '') { return get_theme_mod('mjkyp_social_' . $key, $default); }
