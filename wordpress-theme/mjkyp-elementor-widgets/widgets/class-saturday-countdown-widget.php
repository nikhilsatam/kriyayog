<?php
if (!defined('ABSPATH')) exit;

class MJKYP_Saturday_Countdown_Widget extends \Elementor\Widget_Base {
    public function get_name() { return 'mjkyp_saturday_countdown'; }
    public function get_title() { return __('Saturday Countdown', 'mjkyp'); }
    public function get_icon() { return 'eicon-countdown'; }
    public function get_categories() { return ['mjkyp']; }
    public function get_keywords() { return ['mjkyp','countdown','saturday','satsang','meditation']; }

    protected function register_controls() {
        $this->start_controls_section('content', ['label' => __('Content', 'mjkyp')]);
        $this->add_control('kicker', ['label' => __('Eyebrow', 'mjkyp'), 'type' => \Elementor\Controls_Manager::TEXT, 'default' => __('Every Saturday — Worldwide', 'mjkyp')]);
        $this->add_control('title', ['label' => __('Title', 'mjkyp'), 'type' => \Elementor\Controls_Manager::TEXT, 'default' => __('Inner Chakra Meditation for Universal Peace', 'mjkyp')]);
        $this->add_control('body', [
            'label' => __('Body', 'mjkyp'),
            'type' => \Elementor\Controls_Manager::TEXTAREA,
            'rows' => 4,
            'default' => __('Wherever you are, join the global sangha each Saturday at 5:30 PM IST for a live, guided inner chakra meditation. We sit together as one breath, offering the fruit of our stillness for the peace of all beings.', 'mjkyp'),
        ]);
        $this->add_control('cta_label', ['label' => __('CTA label', 'mjkyp'), 'type' => \Elementor\Controls_Manager::TEXT, 'default' => __('Join the live satsang', 'mjkyp')]);
        $this->add_control('cta_url',   ['label' => __('CTA URL', 'mjkyp'),   'type' => \Elementor\Controls_Manager::URL,  'default' => ['url' => '/events/']]);
        $this->add_control('hour_ist', ['label' => __('Hour (IST 24h)', 'mjkyp'), 'type' => \Elementor\Controls_Manager::NUMBER, 'default' => 17, 'min' => 0, 'max' => 23]);
        $this->add_control('min_ist',  ['label' => __('Minute (IST)', 'mjkyp'), 'type' => \Elementor\Controls_Manager::NUMBER, 'default' => 30, 'min' => 0, 'max' => 59]);
        $this->end_controls_section();
    }

    protected function render() {
        $s = $this->get_settings_for_display();
        $cta_url = $s['cta_url']['url'] ?? '#';
        $target = !empty($s['cta_url']['is_external']) ? ' target="_blank" rel="noopener"' : '';
        $h = (int) $s['hour_ist']; $m = (int) $s['min_ist'];
        ?>
        <div class="mjkypw-countdown-wrap" data-mjkypw-countdown data-hour="<?php echo esc_attr($h); ?>" data-min="<?php echo esc_attr($m); ?>">
          <div class="mjkypw-countdown-grid">
            <div>
              <?php if ($s['kicker']): ?><div class="mjkypw-countdown-eyebrow"><?php echo esc_html($s['kicker']); ?></div><?php endif; ?>
              <h2 class="mjkypw-countdown-title"><?php echo esc_html($s['title']); ?></h2>
              <?php if ($s['body']): ?><p class="mjkypw-countdown-body"><?php echo esc_html($s['body']); ?></p><?php endif; ?>
              <?php if ($s['cta_label']): ?>
                <a class="mjkypw-btn" style="background:#FFCF00;color:#1B1410;" href="<?php echo esc_url($cta_url); ?>"<?php echo $target; ?>><?php echo esc_html($s['cta_label']); ?> ↗</a>
              <?php endif; ?>
            </div>
            <div class="mjkypw-countdown-cells">
              <div class="mjkypw-countdown-cell"><div class="mjkypw-countdown-num" data-d>--</div><div class="mjkypw-countdown-lab"><?php esc_html_e('Days', 'mjkyp'); ?></div></div>
              <div class="mjkypw-countdown-cell"><div class="mjkypw-countdown-num" data-h>--</div><div class="mjkypw-countdown-lab"><?php esc_html_e('Hours', 'mjkyp'); ?></div></div>
              <div class="mjkypw-countdown-cell"><div class="mjkypw-countdown-num" data-m>--</div><div class="mjkypw-countdown-lab"><?php esc_html_e('Min', 'mjkyp'); ?></div></div>
              <div class="mjkypw-countdown-cell"><div class="mjkypw-countdown-num" data-s>--</div><div class="mjkypw-countdown-lab"><?php esc_html_e('Sec', 'mjkyp'); ?></div></div>
            </div>
          </div>
        </div>
        <?php
    }
}
