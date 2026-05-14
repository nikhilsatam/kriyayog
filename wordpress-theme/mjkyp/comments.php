<?php if (!defined('ABSPATH')) exit; if (post_password_required()) return; ?>
<section id="comments" class="mjkyp-comments mjkyp-container mjkyp-section">
  <?php if (have_comments()) : ?>
    <h2 class="mjkyp-h3"><?php printf(esc_html(_n('%s reflection', '%s reflections', get_comments_number(), 'mjkyp')), number_format_i18n(get_comments_number())); ?></h2>
    <ol class="mjkyp-comment-list"><?php wp_list_comments(['style' => 'ol', 'short_ping' => true]); ?></ol>
    <?php the_comments_pagination(); ?>
  <?php endif; ?>
  <?php if (comments_open()) comment_form(['title_reply' => esc_html__('Add your reflection', 'mjkyp'), 'class_submit' => 'mjkyp-button']); ?>
</section>
