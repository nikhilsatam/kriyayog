</main>

<?php
$did_footer = function_exists('elementor_theme_do_location') ? elementor_theme_do_location('footer') : false;
if (!$did_footer) :
  $quote        = get_theme_mod('mjkyp_footer_quote',        __('The Self you are searching for is already breathing you.', 'mjkyp'));
  $quote_author = get_theme_mod('mjkyp_footer_quote_author', __('Abhijitnath Dada', 'mjkyp'));
  $mantra       = get_theme_mod('mjkyp_footer_mantra',       'सर्वे भवन्तु सुखिनः');
  $copyright    = get_theme_mod('mjkyp_footer_copyright',    '');
  if (!$copyright) $copyright = sprintf('&copy; %s %s. %s', esc_html(date('Y')), esc_html(get_bloginfo('name')), esc_html__('Offered in service.', 'mjkyp'));
?>
<footer class="mjkyp-site-footer">
  <div class="mjkyp-footer-halo" aria-hidden="true"></div>
  <div class="mjkyp-container">
    <div class="mjkyp-footer-grid">
      <div class="mjkyp-footer-brand">
        <div class="mjkyp-brand">
          <?php
          if (has_custom_logo()) {
              $logo_id = get_theme_mod('custom_logo');
              if ($logo_id) {
                  echo wp_get_attachment_image($logo_id, 'full', false, ['class' => 'custom-logo', 'alt' => esc_attr(get_bloginfo('name')), 'style' => 'max-height:56px;width:auto']);
              }
          } else {
              echo '<span class="mjkyp-brand-mark">' . mjkyp_lotus_svg(48) . '</span>';
              echo '<span class="mjkyp-brand-name mjkyp-brand-name-lg">' . esc_html(get_bloginfo('name')) . '</span>';
          }
          ?>
        </div>
        <?php if ($quote) : ?><p class="mjkyp-footer-quote">&ldquo;<?php echo wp_kses_post($quote); ?>&rdquo;</p><?php endif; ?>
        <?php if ($quote_author) : ?><p class="mjkyp-footer-quote-by">&mdash; <?php echo esc_html($quote_author); ?></p><?php endif; ?>

        <?php
          $socials = [
            'whatsapp'  => ['M21 12a9 9 0 1 1-3.95-7.47L21 4l-1.53 3.95A9 9 0 0 1 21 12z', __('WhatsApp', 'mjkyp')],
            'youtube'   => ['M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z M10 15.5l5-3.5-5-3.5z', __('YouTube', 'mjkyp')],
            'instagram' => ['M16 8a6 6 0 0 1 6 6v6h-4v-6a2 2 0 0 0-4 0v6h-4v-6a6 6 0 0 1 6-6z', __('Instagram', 'mjkyp')],
            'facebook'  => ['M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z', __('Facebook', 'mjkyp')],
          ];
          $any_social = false;
          foreach (['whatsapp','youtube','instagram','facebook'] as $k) { if (mjkyp_get_social($k)) { $any_social = true; break; } }
          $email = mjkyp_get_social('email');
          if ($any_social || $email) :
        ?>
        <div class="mjkyp-footer-socials">
          <?php foreach ($socials as $k => $info) : $url = mjkyp_get_social($k); if (!$url) continue; ?>
            <a href="<?php echo esc_url($url); ?>" target="_blank" rel="noopener" aria-label="<?php echo esc_attr($info[1]); ?>">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><?php
                if ($k === 'whatsapp') echo '<path d="' . $info[0] . '"/>';
                elseif ($k === 'youtube') echo '<path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor"/>';
                elseif ($k === 'instagram') echo '<rect x="3" y="3" width="18" height="18" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><line x1="17.5" y1="6.5" x2="17.5" y2="6.5" stroke-width="2"/>';
                elseif ($k === 'facebook') echo '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>';
              ?></svg>
            </a>
          <?php endforeach; ?>
          <?php if ($email) : ?>
            <a href="<?php echo esc_url('mailto:' . $email); ?>" aria-label="<?php esc_attr_e('Email', 'mjkyp'); ?>"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></a>
          <?php endif; ?>
        </div>
        <?php endif; ?>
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
        <?php if (is_active_sidebar('mjkyp-footer-1')) dynamic_sidebar('mjkyp-footer-1'); else echo '<p class="mjkyp-footer-list-item">' . esc_html__('Add widgets in Appearance → Widgets, or edit footer content under Customize → MJKYP.', 'mjkyp') . '</p>'; ?>
      </div>
    </div>

    <div class="mjkyp-footer-bottom">
      <span><?php echo wp_kses_post($copyright); ?></span>
      <?php if ($mantra) : ?><span class="mjkyp-footer-mantra" lang="sa"><?php echo esc_html($mantra); ?></span><?php endif; ?>
    </div>
  </div>
</footer>
<?php endif; ?>

<?php wp_footer(); ?>
</body>
</html>
