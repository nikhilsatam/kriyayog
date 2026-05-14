<?php
if (!defined('ABSPATH')) exit;

class MJKYP_Mission_Band_Widget extends \Elementor\Widget_Base {
    public function get_name() { return 'mjkyp_mission_band'; }
    public function get_title() { return __('Mission Band', 'mjkyp'); }
    public function get_icon() { return 'eicon-checklist'; }
    public function get_categories() { return ['mjkyp']; }

    protected function register_controls() {
        $this->start_controls_section('content', ['label' => __('Content', 'mjkyp')]);
        $this->add_control('eyebrow', ['label' => __('Eyebrow', 'mjkyp'), 'type' => \Elementor\Controls_Manager::TEXT, 'default' => __('Our Mission', 'mjkyp')]);
        $this->add_control('title', [
            'label' => __('Title', 'mjkyp'),
            'type' => \Elementor\Controls_Manager::TEXTAREA,
            'rows' => 2,
            'default' => __('A sanctuary <em>for</em> sincere seekers — not a school <em>of</em> them.', 'mjkyp'),
            'description' => __('Wrap saffron italics in &lt;em&gt;…&lt;/em&gt;.', 'mjkyp'),
        ]);
        $this->add_control('lede', ['label' => __('Lede', 'mjkyp'), 'type' => \Elementor\Controls_Manager::TEXTAREA, 'rows' => 3, 'default' => __('MJKYP is the living sangha gathered around the teachings of this parampara. It is not an institution in the ordinary sense — it is a stream of breath, silence and remembrance.', 'mjkyp')]);
        $rep = new \Elementor\Repeater();
        $rep->add_control('line', ['label' => __('Line', 'mjkyp'), 'type' => \Elementor\Controls_Manager::TEXTAREA, 'rows' => 2]);
        $this->add_control('items', [
            'label' => __('Mission lines', 'mjkyp'),
            'type' => \Elementor\Controls_Manager::REPEATER,
            'fields' => $rep->get_controls(),
            'default' => [
                ['line' => 'To rekindle inner stillness through the timeless science of Kriya Yoga.'],
                ['line' => 'To carry forward the blessings of Mahavatar Babaji and the Nath sampradaya into modern life.'],
                ['line' => 'To offer free, accessible satsang and meditation for sincere seekers everywhere.'],
                ['line' => 'To nurture a global sangha rooted in compassion, simplicity and self-enquiry.'],
                ['line' => 'To preserve the sacred teachings of our parampara in their living, oral, breath-borne form.'],
            ],
            'title_field' => '{{{ line }}}',
        ]);
        $this->end_controls_section();
    }

    protected function render() {
        $s = $this->get_settings_for_display();
        ?>
        <section class="mjkypw-mission">
          <div class="mjkypw-mission-text">
            <?php echo mjkypew_lotus_svg(28); ?>
            <div style="font-size:11px;letter-spacing:.3em;text-transform:uppercase;color:#d2391a;font-weight:600;margin-top:.4rem"><?php echo esc_html($s['eyebrow']); ?></div>
            <h2><?php echo wp_kses($s['title'], ['em' => []]); ?></h2>
            <?php if ($s['lede']): ?><p><?php echo esc_html($s['lede']); ?></p><?php endif; ?>
          </div>
          <div class="mjkypw-mission-list">
            <?php foreach (($s['items'] ?? []) as $i => $it): ?>
              <div class="mjkypw-mission-item">
                <span class="mjkypw-mission-num"><?php echo (int) ($i + 1); ?></span>
                <p class="mjkypw-mission-text-line"><?php echo esc_html($it['line']); ?></p>
              </div>
            <?php endforeach; ?>
          </div>
        </section>
        <?php
    }
}
