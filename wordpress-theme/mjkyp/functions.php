<?php
if (!defined('ABSPATH')) exit;

define('MJKYP_VERSION', '1.0.0');
define('MJKYP_DIR', get_template_directory());
define('MJKYP_URI', get_template_directory_uri());

/**
 * Theme setup
 */
function mjkyp_setup() {
    load_theme_textdomain('mjkyp', MJKYP_DIR . '/languages');
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('custom-logo', [
        'height'      => 80,
        'width'       => 80,
        'flex-height' => true,
        'flex-width'  => true,
    ]);
    add_theme_support('html5', ['search-form','comment-form','comment-list','gallery','caption','style','script']);
    add_theme_support('automatic-feed-links');
    add_theme_support('responsive-embeds');
    add_theme_support('align-wide');
    add_theme_support('editor-styles');
    add_theme_support('wp-block-styles');
    add_theme_support('woocommerce');

    // Elementor full editor support
    add_theme_support('elementor');
    add_post_type_support('page', 'elementor');

    register_nav_menus([
        'primary' => __('Primary Menu', 'mjkyp'),
        'footer'  => __('Footer Menu', 'mjkyp'),
    ]);

    add_image_size('mjkyp-card',    900, 600,  true);
    add_image_size('mjkyp-hero',   1920, 1280, true);
    add_image_size('mjkyp-portrait', 800, 1000, true);
}
add_action('after_setup_theme', 'mjkyp_setup');

/**
 * Content width
 */
function mjkyp_content_width() {
    $GLOBALS['content_width'] = apply_filters('mjkyp_content_width', 1280);
}
add_action('after_setup_theme', 'mjkyp_content_width', 0);

/**
 * Assets
 */
function mjkyp_enqueue_assets() {
    // Google Fonts
    wp_enqueue_style(
        'mjkyp-fonts',
        'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300;400;500;600;700&family=Caveat:wght@400;600&family=Tiro+Devanagari+Sanskrit&display=swap',
        [],
        null
    );
    // Base theme metadata (style.css header)
    wp_enqueue_style('mjkyp-base', get_stylesheet_uri(), [], MJKYP_VERSION);
    // Main visual stylesheet
    wp_enqueue_style('mjkyp-main', MJKYP_URI . '/assets/css/mjkyp.css', ['mjkyp-base'], MJKYP_VERSION);
    // Optional smooth scroll (Lenis) from CDN
    wp_enqueue_script('mjkyp-lenis', 'https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js', [], '1.1.13', true);
    // Theme JS
    wp_enqueue_script('mjkyp-main', MJKYP_URI . '/assets/js/mjkyp.js', ['mjkyp-lenis'], MJKYP_VERSION, true);
    wp_localize_script('mjkyp-main', 'MJKYP', [
        'homeUrl' => esc_url(home_url('/')),
        'ajaxUrl' => esc_url(admin_url('admin-ajax.php')),
    ]);
    if (is_singular() && comments_open() && get_option('thread_comments')) {
        wp_enqueue_script('comment-reply');
    }
}
add_action('wp_enqueue_scripts', 'mjkyp_enqueue_assets');

/**
 * Sidebars / widget areas
 */
function mjkyp_register_sidebars() {
    register_sidebar([
        'name'          => __('Footer — Sangha Column', 'mjkyp'),
        'id'            => 'mjkyp-footer-1',
        'before_widget' => '<div class="mjkyp-widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h4 class="mjkyp-widget-title">',
        'after_title'   => '</h4>',
    ]);
}
add_action('widgets_init', 'mjkyp_register_sidebars');

/**
 * Elementor support + Customizer + helpers
 */
require_once MJKYP_DIR . '/inc/elementor-support.php';
require_once MJKYP_DIR . '/inc/template-helpers.php';
require_once MJKYP_DIR . '/inc/customizer.php';

/**
 * Body classes
 */
function mjkyp_body_class($classes) {
    $classes[] = 'mjkyp-body';
    if (mjkyp_is_elementor_full_canvas()) $classes[] = 'mjkyp-canvas-body';
    return $classes;
}
add_filter('body_class', 'mjkyp_body_class');

/**
 * Pingback
 */
function mjkyp_pingback_header() {
    if (is_singular() && pings_open()) {
        printf('<link rel="pingback" href="%s">', esc_url(get_bloginfo('pingback_url')));
    }
}
add_action('wp_head', 'mjkyp_pingback_header');

/**
 * Excerpt tuning
 */
function mjkyp_excerpt_length() { return 24; }
add_filter('excerpt_length', 'mjkyp_excerpt_length');
function mjkyp_excerpt_more() { return '…'; }
add_filter('excerpt_more', 'mjkyp_excerpt_more');
