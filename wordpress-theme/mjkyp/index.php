<?php get_header(); ?>
<section class="mjkyp-container mjkyp-section">
  <header class="mjkyp-page-head">
    <?php echo mjkyp_divider(is_home() ? __('Reflections', 'mjkyp') : ''); ?>
    <h1 class="mjkyp-display"><?php is_home() ? bloginfo('name') : the_archive_title(); ?></h1>
    <?php if (is_archive() && ($desc = get_the_archive_description())) : ?>
      <p class="mjkyp-lede"><?php echo wp_kses_post($desc); ?></p>
    <?php endif; ?>
  </header>

  <?php if (have_posts()) : ?>
    <div class="mjkyp-grid mjkyp-grid-3">
      <?php while (have_posts()) : the_post(); get_template_part('templates/card-post'); endwhile; ?>
    </div>
    <div class="mjkyp-pagination"><?php the_posts_pagination(['mid_size' => 2, 'prev_text' => __('← Previous', 'mjkyp'), 'next_text' => __('Next →', 'mjkyp')]); ?></div>
  <?php else : ?>
    <p class="mjkyp-lede"><?php esc_html_e('Nothing has been published yet. The silence is composing.', 'mjkyp'); ?></p>
  <?php endif; ?>
</section>
<?php get_footer(); ?>
