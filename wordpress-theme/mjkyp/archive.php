<?php get_header(); ?>
<section class="mjkyp-container mjkyp-section">
  <header class="mjkyp-page-head">
    <?php echo mjkyp_divider(esc_html(post_type_archive_title('', false))); ?>
    <h1 class="mjkyp-display"><?php the_archive_title(); ?></h1>
    <?php if ($desc = get_the_archive_description()) : ?><p class="mjkyp-lede"><?php echo wp_kses_post($desc); ?></p><?php endif; ?>
  </header>
  <?php if (have_posts()) : ?>
    <div class="mjkyp-grid mjkyp-grid-3">
      <?php while (have_posts()) : the_post(); get_template_part('templates/card-post'); endwhile; ?>
    </div>
    <div class="mjkyp-pagination"><?php the_posts_pagination(['mid_size' => 2]); ?></div>
  <?php else : ?>
    <p class="mjkyp-lede"><?php esc_html_e('No entries here yet.', 'mjkyp'); ?></p>
  <?php endif; ?>
</section>
<?php get_footer(); ?>
