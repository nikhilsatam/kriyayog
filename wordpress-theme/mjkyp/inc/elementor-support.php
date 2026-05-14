<?php
if (!defined('ABSPATH')) exit;

/**
 * Register Elementor theme locations so Elementor Pro can build header, footer,
 * single, and archive templates via Theme Builder.
 */
function mjkyp_register_elementor_locations($elementor_theme_manager) {
    if (!$elementor_theme_manager) return;
    $elementor_theme_manager->register_all_core_location();
}
add_action('elementor/theme/register_locations', 'mjkyp_register_elementor_locations');

/**
 * Register MJKYP color & typography presets for the Elementor Site Settings.
 */
function mjkyp_elementor_kit_defaults($settings) {
    return $settings;
}
add_filter('elementor/kit/initial_settings', 'mjkyp_elementor_kit_defaults');

/**
 * Detect Elementor canvas / full-width-page templates for body class logic.
 */
function mjkyp_is_elementor_full_canvas() {
    if (!is_singular()) return false;
    $tpl = get_page_template_slug(get_the_ID());
    return in_array($tpl, ['template-canvas.php'], true);
}
