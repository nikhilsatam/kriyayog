<?php if (!defined('ABSPATH')) exit; ?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo('charset'); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="profile" href="https://gmpg.org/xfn/11">
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="mjkyp-skip" href="#mjkyp-content"><?php esc_html_e('Skip to content', 'mjkyp'); ?></a>

<?php
$did_header = function_exists('elementor_theme_do_location') ? elementor_theme_do_location('header') : false;
if (!$did_header) :
  $show_brand_text = (bool) get_theme_mod('mjkyp_show_brand_text', true);
  $tagline        = get_theme_mod('mjkyp_brand_tagline', '');
  if (!$tagline) $tagline = get_bloginfo('description');
  $cta_show  = (bool) get_theme_mod('mjkyp_cta_show', true);
  $cta_label = get_theme_mod('mjkyp_cta_label', __('Join Satsang', 'mjkyp'));
  $cta_url   = get_theme_mod('mjkyp_cta_url',   home_url('/events/'));
?>
<header class="mjkyp-site-header mjkyp-variant-<?php echo esc_attr(get_theme_mod('mjkyp_header_variant', 'floating')); ?>" data-mjkyp-nav>
  <div class="mjkyp-container mjkyp-nav">
    <div class="mjkyp-brand">
      <a class="mjkyp-brand-link" href="<?php echo esc_url(home_url('/')); ?>">
        <span class="mjkyp-brand-mark">
          <?php
          if (has_custom_logo()) {
              $logo_id = get_theme_mod('custom_logo');
              if ($logo_id) {
                  echo wp_get_attachment_image($logo_id, 'full', false, ['class' => 'custom-logo', 'alt' => esc_attr(get_bloginfo('name'))]);
              }
          } else {
              echo mjkyp_lotus_svg(28);
          }
          ?>
        </span>
        <?php if ($show_brand_text) : ?>
        <span class="mjkyp-brand-text">
          <span class="mjkyp-brand-name"><?php bloginfo('name'); ?></span>
          <?php if ($tagline) : ?><span class="mjkyp-brand-tag"><?php echo esc_html($tagline); ?></span><?php endif; ?>
        </span>
        <?php endif; ?>
      </a>
    </div>

    <nav class="mjkyp-primary-nav" aria-label="<?php esc_attr_e('Primary', 'mjkyp'); ?>">
      <?php wp_nav_menu([
        'theme_location' => 'primary',
        'container'      => false,
        'menu_class'     => 'mjkyp-menu',
        'fallback_cb'    => 'mjkyp_default_primary_menu',
        'depth'          => 3,
      ]); ?>
    </nav>

    <?php if ($cta_show && $cta_label) : ?>
      <a class="mjkyp-cta" href="<?php echo esc_url($cta_url ?: home_url('/')); ?>"><?php echo esc_html($cta_label); ?></a>
    <?php endif; ?>

    <button class="mjkyp-menu-toggle" aria-expanded="false" aria-controls="mjkyp-mobile-menu">
      <span class="mjkyp-menu-toggle-bar"></span>
      <span class="mjkyp-menu-toggle-bar"></span>
      <span class="mjkyp-menu-toggle-bar"></span>
      <span class="screen-reader-text"><?php esc_html_e('Menu', 'mjkyp'); ?></span>
    </button>
  </div>

  <div id="mjkyp-mobile-menu" class="mjkyp-mobile-menu" hidden>
    <?php wp_nav_menu([
      'theme_location' => 'primary',
      'container'      => false,
      'menu_class'     => 'mjkyp-mobile-menu-list',
      'fallback_cb'    => 'mjkyp_default_primary_menu',
    ]); ?>
    <?php if ($cta_show && $cta_label) : ?>
      <a class="mjkyp-cta mjkyp-cta-block" href="<?php echo esc_url($cta_url ?: home_url('/')); ?>"><?php echo esc_html($cta_label); ?></a>
    <?php endif; ?>
  </div>
</header>
<?php
endif;

if (!function_exists('mjkyp_default_primary_menu')) {
function mjkyp_default_primary_menu() {
    echo '<ul class="mjkyp-menu mjkyp-menu-fallback">';
    $items = [ home_url('/') => __('Home', 'mjkyp'), home_url('/about/') => __('About', 'mjkyp'), home_url('/events/') => __('Events', 'mjkyp'), home_url('/blog/') => __('Blog', 'mjkyp'), home_url('/contact/') => __('Contact', 'mjkyp') ];
    foreach ($items as $url => $label) printf('<li><a href="%s">%s</a></li>', esc_url($url), esc_html($label));
    echo '</ul>';
}}
?>
<main id="mjkyp-content" class="mjkyp-main">
