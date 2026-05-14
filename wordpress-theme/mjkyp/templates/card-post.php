<?php if (!defined('ABSPATH')) exit; ?>
<article <?php post_class('mjkyp-card'); ?>>
  <?php if (has_post_thumbnail()) : ?>
    <a class="mjkyp-card-media" href="<?php the_permalink(); ?>" aria-label="<?php the_title_attribute(); ?>">
      <?php the_post_thumbnail('mjkyp-card', ['loading' => 'lazy']); ?>
    </a>
  <?php endif; ?>
  <div class="mjkyp-card-body">
    <div class="mjkyp-card-meta">
      <?php $cats = get_the_category(); if (!empty($cats)) : ?>
        <span class="mjkyp-card-cat"><?php echo esc_html($cats[0]->name); ?></span>
      <?php endif; ?>
      <span class="mjkyp-card-dot">·</span>
      <time datetime="<?php echo esc_attr(get_the_date('c')); ?>"><?php echo esc_html(get_the_date()); ?></time>
    </div>
    <h2 class="mjkyp-card-title"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
    <div class="mjkyp-card-excerpt"><?php the_excerpt(); ?></div>
    <a class="mjkyp-card-link" href="<?php the_permalink(); ?>"><?php esc_html_e('Read', 'mjkyp'); ?> ↗</a>
  </div>
</article>
