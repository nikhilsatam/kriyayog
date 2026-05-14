<?php
if (!defined('ABSPATH')) exit;

/**
 * Mirror of theme helpers so this plugin works standalone.
 * Provides: mjkypew_lotus_svg(), mjkypew_sacred_geometry_svg(), mjkypew_divider().
 */

if (!function_exists('mjkypew_lotus_svg')) {
function mjkypew_lotus_svg($size = 28) {
    $s = (int) $size;
    $id = 'mjkypew-lotus-' . wp_unique_id();
    ob_start(); ?>
    <svg viewBox="0 0 64 64" width="<?php echo esc_attr($s); ?>" height="<?php echo esc_attr($s); ?>" class="mjkyp-lotus" aria-hidden="true">
      <defs>
        <linearGradient id="<?php echo esc_attr($id); ?>" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stop-color="#FFCF00"/>
          <stop offset="100%" stop-color="#d2391a"/>
        </linearGradient>
      </defs>
      <g fill="url(#<?php echo esc_attr($id); ?>)" stroke="#d2391a" stroke-width=".8" stroke-linejoin="round">
        <path d="M32 56 C 14 50 6 36 8 22 C 18 28 26 36 32 48 Z" opacity=".55"/>
        <path d="M32 56 C 50 50 58 36 56 22 C 46 28 38 36 32 48 Z" opacity=".55"/>
        <path d="M32 54 C 20 48 14 36 16 24 C 24 30 30 38 32 48 Z" opacity=".78"/>
        <path d="M32 54 C 44 48 50 36 48 24 C 40 30 34 38 32 48 Z" opacity=".78"/>
        <path d="M32 52 C 28 44 28 32 32 18 C 36 32 36 44 32 52 Z"/>
      </g>
      <ellipse cx="32" cy="52" rx="14" ry="2" fill="#d2391a" opacity=".25"/>
    </svg>
    <?php
    return ob_get_clean();
}}

if (!function_exists('mjkypew_sacred_geometry_svg')) {
function mjkypew_sacred_geometry_svg() {
    $gid = 'mjkypew-sg-' . wp_unique_id();
    ob_start(); ?>
    <svg viewBox="0 0 400 400" class="mjkyp-geometry" aria-hidden="true">
      <defs><radialGradient id="<?php echo esc_attr($gid); ?>" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFCF00" stop-opacity=".9"/>
        <stop offset="60%" stop-color="#d2391a" stop-opacity=".35"/>
        <stop offset="100%" stop-color="#d2391a" stop-opacity="0"/>
      </radialGradient></defs>
      <circle cx="200" cy="200" r="170" fill="url(#<?php echo esc_attr($gid); ?>)"/>
      <g fill="none" stroke="#d2391a" stroke-opacity=".35" stroke-width=".6">
        <?php for ($i=0; $i<12; $i++) {
          $a = $i * (M_PI/6);
          printf('<circle cx="%.2f" cy="%.2f" r="80"/>', 200 + cos($a)*50, 200 + sin($a)*50);
        } ?>
        <circle cx="200" cy="200" r="80"/>
        <circle cx="200" cy="200" r="140" stroke-opacity=".5"/>
        <circle cx="200" cy="200" r="170" stroke-opacity=".25"/>
      </g>
    </svg>
    <?php
    return ob_get_clean();
}}
