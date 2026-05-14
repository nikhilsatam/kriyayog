<?php
if (!defined('ABSPATH')) exit;

class MJKYP_Satsang_Carousel_Widget extends \Elementor\Widget_Base {
    public function get_name() { return 'mjkyp_satsang_carousel'; }
    public function get_title() { return __('Satsang Carousel', 'mjkyp'); }
    public function get_icon() { return 'eicon-slider-push'; }
    public function get_categories() { return ['mjkyp']; }

    protected function register_controls() {
        $this->start_controls_section('content', ['label' => __('Content', 'mjkyp')]);
        $this->add_control('eyebrow', ['label' => __('Eyebrow', 'mjkyp'), 'type' => \Elementor\Controls_Manager::TEXT, 'default' => __('Featured Satsang', 'mjkyp')]);
        $this->add_control('title',   ['label' => __('Title', 'mjkyp'),   'type' => \Elementor\Controls_Manager::TEXT, 'default' => __('Sit with us, again and again.', 'mjkyp')]);
        $this->add_control('interval',['label' => __('Auto-rotate (ms)', 'mjkyp'), 'type' => \Elementor\Controls_Manager::NUMBER, 'default' => 6000, 'min' => 2000]);

        $rep = new \Elementor\Repeater();
        $rep->add_control('image', ['label' => __('Image', 'mjkyp'), 'type' => \Elementor\Controls_Manager::MEDIA]);
        $rep->add_control('schedule', ['label' => __('Schedule', 'mjkyp'), 'type' => \Elementor\Controls_Manager::TEXT, 'default' => 'Saturday · 5:30 PM IST']);
        $rep->add_control('title',    ['label' => __('Title', 'mjkyp'),    'type' => \Elementor\Controls_Manager::TEXT]);
        $this->add_control('slides', [
            'label' => __('Slides', 'mjkyp'),
            'type'  => \Elementor\Controls_Manager::REPEATER,
            'fields' => $rep->get_controls(),
            'default' => [
                ['title' => 'On the Silence Behind the Breath',     'schedule' => 'Saturday · 5:30 PM IST'],
                ['title' => 'Mahavatar Babaji & The Living Lineage','schedule' => 'Saturday · 5:30 PM IST'],
                ['title' => 'Kriya, Devotion, and Daily Life',      'schedule' => 'Saturday · 5:30 PM IST'],
            ],
            'title_field' => '{{{ title }}}',
        ]);
        $this->add_control('cta_label', ['label' => __('CTA label', 'mjkyp'), 'type' => \Elementor\Controls_Manager::TEXT, 'default' => __('Attend live', 'mjkyp')]);
        $this->add_control('cta_url',   ['label' => __('CTA URL', 'mjkyp'),   'type' => \Elementor\Controls_Manager::URL,  'default' => ['url' => '/events/']]);
        $this->end_controls_section();
    }

    protected function render() {
        $s = $this->get_settings_for_display();
        $slides = $s['slides'] ?? [];
        $cta_url = $s['cta_url']['url'] ?? '#';
        ?>
        <section class="mjkypw-carousel">
          <div class="mjkypw-carousel-head">
            <div>
              <?php echo mjkypew_lotus_svg(20); ?>
              <div style="font-size:11px;letter-spacing:.3em;text-transform:uppercase;color:#d2391a;font-weight:600;margin:.4rem 0"><?php echo esc_html($s['eyebrow']); ?></div>
              <h2><?php echo esc_html($s['title']); ?></h2>
            </div>
            <div class="mjkypw-carousel-dots">
              <?php foreach ($slides as $i => $_): ?>
                <button type="button" class="<?php echo $i === 0 ? 'is-active' : ''; ?>" aria-label="Slide <?php echo (int) ($i + 1); ?>"></button>
              <?php endforeach; ?>
            </div>
          </div>
          <div class="mjkypw-carousel-stage" data-mjkypw-carousel data-interval="<?php echo esc_attr((int)$s['interval']); ?>">
            <?php foreach ($slides as $i => $slide):
              $img = $slide['image']['url'] ?? '';
            ?>
              <div class="mjkypw-carousel-slide <?php echo $i === 0 ? 'is-active' : ''; ?>">
                <?php if ($img): ?><img src="<?php echo esc_url($img); ?>" alt="<?php echo esc_attr($slide['title']); ?>"><?php endif; ?>
                <div class="mjkypw-carousel-content">
                  <?php if (!empty($slide['schedule'])): ?><div class="mjkypw-carousel-eyebrow"><?php echo esc_html($slide['schedule']); ?></div><?php endif; ?>
                  <h3 class="mjkypw-carousel-title"><?php echo esc_html($slide['title']); ?></h3>
                  <?php if (!empty($s['cta_label'])): ?>
                    <a class="mjkypw-btn" style="background:#FFCF00;color:#1B1410;margin-top:1.2rem" href="<?php echo esc_url($cta_url); ?>"><?php echo esc_html($s['cta_label']); ?> ↗</a>
                  <?php endif; ?>
                </div>
              </div>
            <?php endforeach; ?>
          </div>
        </section>
        <?php
    }
}
