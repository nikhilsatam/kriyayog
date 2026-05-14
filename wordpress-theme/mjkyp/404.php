<?php get_header(); ?>
<section class="mjkyp-container mjkyp-section mjkyp-404">
  <div class="mjkyp-page-head mjkyp-center">
    <?php echo mjkyp_divider(__('Not Found', 'mjkyp')); ?>
    <div class="mjkyp-lotus-display"><?php mjkyp_the_lotus(96); ?></div>
    <h1 class="mjkyp-display">404</h1>
    <p class="mjkyp-lede"><?php esc_html_e('The page you were looking for is in silence. Return home and breathe.', 'mjkyp'); ?></p>
    <a class="mjkyp-button" href="<?php echo esc_url(home_url('/')); ?>"><?php esc_html_e('Return Home', 'mjkyp'); ?></a>
  </div>
</section>
<?php get_footer(); ?>
