<?php
/**
 * Plugin Name:       MJKYP — Elementor Widgets
 * Plugin URI:        https://mjkyp.org
 * Description:       Custom Elementor widgets for the MJKYP Digital Sanctuary theme. Adds Cinematic Hero, Saturday Countdown (5:30 PM IST), Mission Band, Spiritual Paths Grid, Quote Rotator, Testimonials, Lotus Divider, and Satsang Carousel.
 * Version:           1.0.0
 * Requires at least: 6.0
 * Requires PHP:      7.4
 * Author:            Mahavatar Jyoti Kriya Yog Parivar
 * Author URI:        https://mjkyp.org
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       mjkyp
 * Elementor tested up to: 3.21.0
 * Elementor Pro tested up to: 3.21.0
 */
if (!defined('ABSPATH')) exit;

define('MJKYPEW_VERSION', '1.0.0');
define('MJKYPEW_FILE', __FILE__);
define('MJKYPEW_DIR', plugin_dir_path(__FILE__));
define('MJKYPEW_URL', plugin_dir_url(__FILE__));

function mjkypew_elementor_missing_notice() {
    if (!current_user_can('activate_plugins')) return;
    echo '<div class="notice notice-warning"><p><strong>MJKYP — Elementor Widgets</strong> requires <a href="' . esc_url(admin_url('plugin-install.php?s=elementor&tab=search&type=term')) . '">Elementor</a> to be installed and active.</p></div>';
}

function mjkypew_php_version_notice() {
    echo '<div class="notice notice-error"><p><strong>MJKYP — Elementor Widgets</strong> requires PHP 7.4+.</p></div>';
}

function mjkypew_init() {
    if (version_compare(PHP_VERSION, '7.4', '<')) {
        add_action('admin_notices', 'mjkypew_php_version_notice');
        return;
    }
    if (!did_action('elementor/loaded')) {
        add_action('admin_notices', 'mjkypew_elementor_missing_notice');
        return;
    }

    // Base helpers — echo lotus / sacred geometry SVGs (mirror theme helpers so the
    // plugin works even when not used with the MJKYP theme).
    require_once MJKYPEW_DIR . 'inc/svg-marks.php';

    add_action('elementor/elements/categories_registered', 'mjkypew_register_category');
    add_action('elementor/widgets/register', 'mjkypew_register_widgets');
    add_action('elementor/frontend/after_enqueue_styles', 'mjkypew_enqueue_styles');
    add_action('elementor/editor/after_enqueue_styles',   'mjkypew_enqueue_styles');
    add_action('wp_enqueue_scripts',                       'mjkypew_enqueue_styles');
    add_action('wp_enqueue_scripts',                       'mjkypew_enqueue_scripts');
    add_action('elementor/frontend/before_enqueue_scripts','mjkypew_enqueue_scripts');

    // Enable Google fonts in editor too (in case the theme isn't active).
    add_action('elementor/editor/after_enqueue_styles', 'mjkypew_enqueue_fonts');
    add_action('wp_enqueue_scripts',                    'mjkypew_enqueue_fonts');
}
add_action('plugins_loaded', 'mjkypew_init');

function mjkypew_register_category($elements_manager) {
    $elements_manager->add_category('mjkyp', [
        'title' => __('MJKYP — Sanctuary', 'mjkyp'),
        'icon'  => 'eicon-meditation',
    ]);
}

function mjkypew_register_widgets($widgets_manager) {
    $widgets = [
        'class-lotus-divider-widget'       => 'MJKYP_Lotus_Divider_Widget',
        'class-hero-widget'                => 'MJKYP_Hero_Widget',
        'class-saturday-countdown-widget'  => 'MJKYP_Saturday_Countdown_Widget',
        'class-mission-band-widget'        => 'MJKYP_Mission_Band_Widget',
        'class-spiritual-paths-widget'     => 'MJKYP_Spiritual_Paths_Widget',
        'class-satsang-carousel-widget'    => 'MJKYP_Satsang_Carousel_Widget',
        'class-quote-rotator-widget'       => 'MJKYP_Quote_Rotator_Widget',
        'class-testimonials-widget'        => 'MJKYP_Testimonials_Widget',
    ];
    foreach ($widgets as $file => $class) {
        require_once MJKYPEW_DIR . "widgets/{$file}.php";
        if (class_exists($class)) {
            $widgets_manager->register(new $class());
        }
    }
}

function mjkypew_enqueue_styles() {
    if (wp_style_is('mjkypew-widgets', 'enqueued')) return;
    wp_enqueue_style('mjkypew-widgets', MJKYPEW_URL . 'assets/css/widgets.css', [], MJKYPEW_VERSION);
}

function mjkypew_enqueue_scripts() {
    if (wp_script_is('mjkypew-widgets', 'enqueued')) return;
    wp_enqueue_script('mjkypew-widgets', MJKYPEW_URL . 'assets/js/widgets.js', [], MJKYPEW_VERSION, true);
}

function mjkypew_enqueue_fonts() {
    if (wp_style_is('mjkypew-fonts', 'enqueued')) return;
    wp_enqueue_style('mjkypew-fonts', 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300;400;500;600;700&family=Caveat:wght@400;600&family=Tiro+Devanagari+Sanskrit&display=swap', [], null);
}
