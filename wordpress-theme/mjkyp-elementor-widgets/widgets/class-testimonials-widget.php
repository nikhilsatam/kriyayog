<?php
if (!defined('ABSPATH')) exit;

class MJKYP_Testimonials_Widget extends \Elementor\Widget_Base {
    public function get_name() { return 'mjkyp_testimonials'; }
    public function get_title() { return __('Testimonials', 'mjkyp'); }
    public function get_icon() { return 'eicon-testimonial-carousel'; }
    public function get_categories() { return ['mjkyp']; }

    protected function register_controls() {
        $this->start_controls_section('content', ['label' => __('Content', 'mjkyp')]);
        $this->add_control('eyebrow', ['label' => __('Eyebrow', 'mjkyp'), 'type' => \Elementor\Controls_Manager::TEXT, 'default' => __('Voices from the Sangha', 'mjkyp')]);
        $this->add_control('title',   ['label' => __('Title', 'mjkyp'),   'type' => \Elementor\Controls_Manager::TEXT, 'default' => __('A family of seekers.', 'mjkyp')]);

        $rep = new \Elementor\Repeater();
        $rep->add_control('text', ['label' => __('Quote', 'mjkyp'), 'type' => \Elementor\Controls_Manager::TEXTAREA, 'rows' => 4]);
        $rep->add_control('name', ['label' => __('Name', 'mjkyp'), 'type' => \Elementor\Controls_Manager::TEXT]);
        $rep->add_control('city', ['label' => __('City',  'mjkyp'), 'type' => \Elementor\Controls_Manager::TEXT]);
        $this->add_control('items', [
            'label' => __('Testimonials', 'mjkyp'),
            'type'  => \Elementor\Controls_Manager::REPEATER,
            'fields' => $rep->get_controls(),
            'default' => [
                ['name' => 'Aarti S.',  'city' => 'Pune',       'text' => 'The Saturday satsang has become the still point of my week. I arrive scattered and leave gathered.'],
                ['name' => 'Rohan M.',  'city' => 'Bengaluru',  'text' => 'I came searching for technique and found a family of seekers and a teacher who keeps pointing inward.'],
                ['name' => 'Priya N.',  'city' => 'London',     'text' => 'Across time zones, the breath is the same. That is the gift of this sangha.'],
            ],
            'title_field' => '{{{ name }}}',
        ]);
        $this->end_controls_section();
    }

    protected function render() {
        $s = $this->get_settings_for_display();
        ?>
        <section class="mjkypw-testimonials">
          <div class="mjkypw-testimonials-head">
            <?php echo mjkypew_lotus_svg(22); ?>
            <div style="font-size:11px;letter-spacing:.3em;text-transform:uppercase;color:#d2391a;font-weight:600;margin:.4rem 0"><?php echo esc_html($s['eyebrow']); ?></div>
            <h2><?php echo esc_html($s['title']); ?></h2>
          </div>
          <div class="mjkypw-testimonials-grid">
            <?php foreach (($s['items'] ?? []) as $it): ?>
              <figure class="mjkypw-testimonial">
                <svg class="mjkypw-testimonial-quote" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 14c0-4 3-7 7-8M14 14c0-4 3-7 7-8M3 21h4l2-7H5a2 2 0 0 1-2-2v-3M14 21h4l2-7h-4a2 2 0 0 1-2-2v-3"/></svg>
                <blockquote>&ldquo;<?php echo esc_html($it['text']); ?>&rdquo;</blockquote>
                <cite><b><?php echo esc_html($it['name']); ?></b> · <?php echo esc_html($it['city']); ?></cite>
              </figure>
            <?php endforeach; ?>
          </div>
        </section>
        <?php
    }
}
