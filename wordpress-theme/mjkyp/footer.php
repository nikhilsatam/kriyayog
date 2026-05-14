</main>

<?php
$did_footer = function_exists('elementor_theme_do_location') ? elementor_theme_do_location('footer') : false;
if (!$did_footer) :
?>
<footer class="mjkyp-site-footer">
  <div class="mjkyp-footer-halo" aria-hidden="true"></div>
  <div class="mjkyp-container">
    <div class="mjkyp-footer-grid">
      <div class="mjkyp-footer-brand">
        <div class="mjkyp-brand">
          <?php if (has_custom_logo()) : the_custom_logo(); else : ?>
            <span class="mjkyp-brand-mark"><?php mjkyp_the_lotus(48); ?></span>
            <span class="mjkyp-brand-name mjkyp-brand-name-lg"><?php bloginfo('name'); ?></span>
          <?php endif; ?>
        </div>
        <p class="mjkyp-footer-quote">&ldquo;<?php esc_html_e('The Self you are searching for is already breathing you.', 'mjkyp'); ?>&rdquo;</p>
        <p class="mjkyp-footer-quote-by">&mdash; <?php esc_html_e('Abhijitnath Dada', 'mjkyp'); ?></p>
      </div>

      <div class="mjkyp-footer-menu">
        <h4 class="mjkyp-footer-title"><?php esc_html_e('Explore', 'mjkyp'); ?></h4>
        <?php wp_nav_menu([
          'theme_location' => 'footer',
          'container'      => false,
          'menu_class'     => 'mjkyp-footer-list',
          'fallback_cb'    => 'mjkyp_default_primary_menu',
          'depth'          => 1,
        ]); ?>
      </div>

      <div class="mjkyp-footer-widgets">
        <h4 class="mjkyp-footer-title"><?php esc_html_e('Sangha', 'mjkyp'); ?></h4>
        <?php if (is_active_sidebar('mjkyp-footer-1')) dynamic_sidebar('mjkyp-footer-1'); else echo '<p class="mjkyp-footer-list-item">' . esc_html__('Add widgets in Appearance → Widgets.', 'mjkyp') . '</p>'; ?>
      </div>
    </div>

    <div class="mjkyp-footer-bottom">
      <span>&copy; <?php echo esc_html(date('Y')); ?> <?php bloginfo('name'); ?>. <?php esc_html_e('Offered in service.', 'mjkyp'); ?></span>
      <span class="mjkyp-footer-mantra" lang="sa">सर्वे भवन्तु सुखिनः</span>
    </div>
  </div>
</footer>
<?php endif; ?>

<?php wp_footer(); ?>
</body>
</html>
