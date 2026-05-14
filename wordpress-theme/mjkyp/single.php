<?php get_header(); ?>
<?php while (have_posts()) : the_post();
  $built_with_elementor = false;
  if (class_exists('\\Elementor\\Plugin')) {
    $doc = \Elementor\Plugin::$instance->documents->get(get_the_ID());
    if ($doc && method_exists($doc, 'is_built_with_elementor')) $built_with_elementor = $doc->is_built_with_elementor();
  }
?>
<?php if ($built_with_elementor) : the_content(); else : ?>
<article <?php post_class('mjkyp-container mjkyp-section mjkyp-prose'); ?>>
  <header class="mjkyp-page-head">
    <div class="mjkyp-meta">
      <span class="mjkyp-meta-cat"><?php echo esc_html(get_the_category_list(' · ')); ?></span>
      <span class="mjkyp-meta-dot">·</span>
      <time datetime="<?php echo esc_attr(get_the_date('c')); ?>"><?php echo esc_html(get_the_date()); ?></time>
    </div>
    <h1 class="mjkyp-display"><?php the_title(); ?></h1>
  </header>
  <?php if (has_post_thumbnail()) : ?>
    <div class="mjkyp-page-cover"><?php the_post_thumbnail('mjkyp-hero'); ?></div>
  <?php endif; ?>
  <div class="mjkyp-page-body"><?php the_content(); ?></div>
  <?php wp_link_pages(['before' => '<nav class="mjkyp-page-pages">', 'after' => '</nav>']); ?>
</article>
<?php if (comments_open() || get_comments_number()) : comments_template(); endif; ?>
<?php endif; ?>
<?php endwhile; ?>
<?php get_footer(); ?>
