<?php
if (!defined('ABSPATH')) exit;

class MJKYP_Hero_Widget extends \Elementor\Widget_Base {
    public function get_name() { return 'mjkyp_hero'; }
    public function get_title() { return __('Cinematic Hero', 'mjkyp'); }
    public function get_icon() { return 'eicon-banner'; }
    public function get_categories() { return ['mjkyp']; }
    public function get_keywords() { return ['mjkyp','hero','banner','dada','babaji']; }

    protected function register_controls() {
        $this->start_controls_section('content', ['label' => __('Hero Content', 'mjkyp')]);
        $this->add_control('kicker', [
            'label' => __('Kicker', 'mjkyp'),
            'type' => \Elementor\Controls_Manager::TEXT,
            'default' => __('Live every Saturday · 5:30 PM IST', 'mjkyp'),
        ]);
        $this->add_control('title', [
            'label' => __('Headline', 'mjkyp'),
            'type' => \Elementor\Controls_Manager::TEXTAREA,
            'rows' => 3,
            'default' => __('Return to the <em>silence</em> already breathing you.', 'mjkyp'),
            'description' => __('Wrap an italic accent in &lt;em&gt;…&lt;/em&gt; for the saffron-gold gradient.', 'mjkyp'),
        ]);
        $this->add_control('lede', [
            'label' => __('Description', 'mjkyp'),
            'type' => \Elementor\Controls_Manager::TEXTAREA,
            'rows' => 4,
            'default' => __('A digital sanctuary for Kriya Yoga, satsang and inner awakening — carrying the blessings of Mahavatar Babaji and the parampara of Himalayan Kriya Yogi Abhijitnath Dada.', 'mjkyp'),
        ]);
        $this->add_control('primary_label', ['label' => __('Primary CTA label', 'mjkyp'), 'type' => \Elementor\Controls_Manager::TEXT, 'default' => __('Join the Saturday Satsang', 'mjkyp')]);
        $this->add_control('primary_url',   ['label' => __('Primary CTA URL', 'mjkyp'),   'type' => \Elementor\Controls_Manager::URL,  'default' => ['url' => '/events/']]);
        $this->add_control('secondary_label', ['label' => __('Secondary CTA label', 'mjkyp'), 'type' => \Elementor\Controls_Manager::TEXT, 'default' => __('Meet Abhijitnath Dada', 'mjkyp')]);
        $this->add_control('secondary_url',   ['label' => __('Secondary CTA URL', 'mjkyp'),   'type' => \Elementor\Controls_Manager::URL,  'default' => ['url' => '/about/abhijitnath-dada/']]);
        $this->add_control('image', [
            'label' => __('Portrait image', 'mjkyp'),
            'type'  => \Elementor\Controls_Manager::MEDIA,
            'default' => ['url' => \Elementor\Utils::get_placeholder_image_src()],
        ]);
        $this->add_control('caption_eyebrow', ['label' => __('Caption eyebrow', 'mjkyp'), 'type' => \Elementor\Controls_Manager::TEXT, 'default' => __('In the lineage of', 'mjkyp')]);
        $this->add_control('caption_line',    ['label' => __('Caption line', 'mjkyp'),    'type' => \Elementor\Controls_Manager::TEXT, 'default' => __('Mahavatar Babaji · Abhijitnath Dada', 'mjkyp')]);
        $this->add_control('show_livepill', [
            'label' => __('Show “Live Satsang” pill', 'mjkyp'),
            'type' => \Elementor\Controls_Manager::SWITCHER, 'default' => 'yes',
        ]);
        $this->end_controls_section();

        $this->start_controls_section('tags', ['label' => __('Lineage tags', 'mjkyp')]);
        $rep = new \Elementor\Repeater();
        $rep->add_control('tag_label', ['label' => __('Tag', 'mjkyp'), 'type' => \Elementor\Controls_Manager::TEXT, 'default' => __('Kriya Yoga', 'mjkyp')]);
        $rep->add_control('tag_sub',   ['label' => __('Subtitle', 'mjkyp'), 'type' => \Elementor\Controls_Manager::TEXT, 'default' => __('transmission', 'mjkyp')]);
        $this->add_control('tags', [
            'label' => __('Tags', 'mjkyp'),
            'type' => \Elementor\Controls_Manager::REPEATER,
            'fields' => $rep->get_controls(),
            'default' => [
                ['tag_label' => 'Kriya Yoga', 'tag_sub' => 'transmission'],
                ['tag_label' => 'Nath',       'tag_sub' => 'lineage'],
                ['tag_label' => 'Varkari',    'tag_sub' => 'devotion'],
            ],
            'title_field' => '{{{ tag_label }}}',
        ]);
        $this->end_controls_section();
    }

    protected function render() {
        $s = $this->get_settings_for_display();
        $img_url = !empty($s['image']['url']) ? $s['image']['url'] : '';
        $primary  = $s['primary_url']['url']   ?? '#';
        $secondary = $s['secondary_url']['url'] ?? '#';
        $primary_target  = !empty($s['primary_url']['is_external']) ? ' target="_blank" rel="noopener"' : '';
        $secondary_target = !empty($s['secondary_url']['is_external']) ? ' target="_blank" rel="noopener"' : '';
        ?>
        <section class="mjkypw-hero">
          <div class="mjkypw-hero-grid">
            <div class="mjkypw-hero-text">
              <?php if ($s['kicker']): ?>
              <div class="mjkypw-eyebrow"><span class="mjkypw-dot"></span><?php echo esc_html($s['kicker']); ?></div>
              <?php endif; ?>
              <h1 class="mjkypw-hero-title"><?php echo wp_kses($s['title'], ['em' => [], 'br' => [], 'strong' => []]); ?></h1>
              <?php if ($s['lede']): ?><p class="mjkypw-hero-lede"><?php echo wp_kses_post($s['lede']); ?></p><?php endif; ?>
              <div class="mjkypw-hero-ctas">
                <?php if ($s['primary_label']): ?>
                  <a class="mjkypw-btn mjkypw-btn-primary" href="<?php echo esc_url($primary); ?>"<?php echo $primary_target; ?>>
                    <?php echo esc_html($s['primary_label']); ?>
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  </a>
                <?php endif; ?>
                <?php if ($s['secondary_label']): ?>
                  <a class="mjkypw-btn mjkypw-btn-ghost" href="<?php echo esc_url($secondary); ?>"<?php echo $secondary_target; ?>><?php echo esc_html($s['secondary_label']); ?></a>
                <?php endif; ?>
              </div>
              <?php if (!empty($s['tags'])): ?>
              <div class="mjkypw-tags">
                <?php foreach ($s['tags'] as $tag): ?>
                  <div><span><?php echo esc_html($tag['tag_label']); ?></span> · <?php echo esc_html($tag['tag_sub']); ?></div>
                <?php endforeach; ?>
              </div>
              <?php endif; ?>
            </div>
            <div class="mjkypw-hero-portrait">
              <div class="mjkypw-glow"></div>
              <div class="mjkypw-frame">
                <div class="mjkypw-frame-inner">
                  <?php if ($img_url): ?><img src="<?php echo esc_url($img_url); ?>" alt="" loading="eager"><?php endif; ?>
                  <div class="mjkypw-overlay"></div>
                  <?php if ('yes' === $s['show_livepill']): ?>
                    <div class="mjkypw-livepill"><span class="mjkypw-dot"></span><?php esc_html_e('Live Satsang', 'mjkyp'); ?></div>
                  <?php endif; ?>
                  <div class="mjkypw-caption">
                    <?php if ($s['caption_eyebrow']): ?><div class="mjkypw-eyebrow-sm"><?php echo esc_html($s['caption_eyebrow']); ?></div><?php endif; ?>
                    <?php if ($s['caption_line']): ?><div class="mjkypw-line"><?php echo esc_html($s['caption_line']); ?></div><?php endif; ?>
                  </div>
                </div>
              </div>
              <div class="mjkypw-lotus-badge"><?php echo mjkypew_lotus_svg(64); ?></div>
            </div>
          </div>
        </section>
        <?php
    }
}
