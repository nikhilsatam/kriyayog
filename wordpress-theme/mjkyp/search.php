<?php get_header(); ?>
<section class="mjkyp-container mjkyp-section">
  <header class="mjkyp-page-head">
    <?php echo mjkyp_divider(__('Search', 'mjkyp')); ?>
    <h1 class="mjkyp-display"><?php printf(esc_html__('Results for “%s”', 'mjkyp'), esc_html(get_search_query())); ?></h1>
  </header>
  <?php if (have_posts()) : ?>
    <div class="mjkyp-grid mjkyp-grid-3">
      <?php while (have_posts()) : the_post(); get_template_part('templates/card-post'); endwhile; ?>
    </div>
  <?php else : ?>
    <p class="mjkyp-lede"><?php esc_html_e('Nothing matches. Try another word.', 'mjkyp'); ?></p>
    <?php get_search_form(); ?>
  <?php endif; ?>
</section>
<?php get_footer(); ?>
