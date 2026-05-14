<?php
/**
 * Template Name: MJKYP — Elementor Canvas
 * Description: Blank canvas for Elementor (no theme header / footer).
 */
if (!defined('ABSPATH')) exit;
nocache_headers();
?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo('charset'); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php wp_head(); ?>
</head>
<body <?php body_class('mjkyp-canvas'); ?>>
<?php wp_body_open(); ?>
<?php while (have_posts()) : the_post(); the_content(); endwhile; ?>
<?php wp_footer(); ?>
</body>
</html>
