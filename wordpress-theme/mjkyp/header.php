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
?>
<header class="mjkyp-site-header" data-mjkyp-nav>
  <div class="mjkyp-container mjkyp-nav">
    <div class="mjkyp-brand">
      <?php if (has_custom_logo()) : the_custom_logo(); else : ?>
        <a class="mjkyp-brand-link" href="<?php echo esc_url(home_url('/')); ?>">
          <span class="mjkyp-brand-mark"><?php mjkyp_the_lotus(28); ?></span>
          <span class="mjkyp-brand-text">
            <span class="mjkyp-brand-name"><?php bloginfo('name'); ?></span>
            <span class="mjkyp-brand-tag"><?php bloginfo('description'); ?></span>
          </span>
        </a>
      <?php endif; ?>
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

    <a class="mjkyp-cta" href="<?php echo esc_url(home_url('/events/')); ?>"><?php esc_html_e('Join Satsang', 'mjkyp'); ?></a>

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
    <a class="mjkyp-cta mjkyp-cta-block" href="<?php echo esc_url(home_url('/events/')); ?>"><?php esc_html_e('Join Satsang', 'mjkyp'); ?></a>
  </div>
</header>
<?php
endif;

function mjkyp_default_primary_menu() {
    echo '<ul class="mjkyp-menu mjkyp-menu-fallback">';
    $items = [ home_url('/') => __('Home', 'mjkyp'), home_url('/about/') => __('About', 'mjkyp'), home_url('/events/') => __('Events', 'mjkyp'), home_url('/blog/') => __('Blog', 'mjkyp'), home_url('/contact/') => __('Contact', 'mjkyp') ];
    foreach ($items as $url => $label) printf('<li><a href="%s">%s</a></li>', esc_url($url), esc_html($label));
    echo '</ul>';
}
?>
<main id="mjkyp-content" class="mjkyp-main">
