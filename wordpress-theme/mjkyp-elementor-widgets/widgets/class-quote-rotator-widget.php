<?php
if (!defined('ABSPATH')) exit;

class MJKYP_Quote_Rotator_Widget extends \Elementor\Widget_Base {
    public function get_name() { return 'mjkyp_quote_rotator'; }
    public function get_title() { return __('Quote Rotator', 'mjkyp'); }
    public function get_icon() { return 'eicon-quote'; }
    public function get_categories() { return ['mjkyp']; }

    protected function register_controls() {
        $this->start_controls_section('content', ['label' => __('Content', 'mjkyp')]);
        $this->add_control('interval', ['label' => __('Rotate every (ms)', 'mjkyp'), 'type' => \Elementor\Controls_Manager::NUMBER, 'default' => 5500, 'min' => 2000]);
        $rep = new \Elementor\Repeater();
        $rep->add_control('text', ['label' => __('Quote text', 'mjkyp'), 'type' => \Elementor\Controls_Manager::TEXTAREA, 'rows' => 3]);
        $rep->add_control('by',   ['label' => __('Attribution', 'mjkyp'), 'type' => \Elementor\Controls_Manager::TEXT, 'default' => 'Abhijitnath Dada']);
        $this->add_control('quotes', [
            'label' => __('Quotes', 'mjkyp'),
            'type'  => \Elementor\Controls_Manager::REPEATER,
            'fields' => $rep->get_controls(),
            'default' => [
                ['text' => 'The Self you are searching for is already breathing you.', 'by' => 'Abhijitnath Dada'],
                ['text' => 'Sit. Breathe. Listen. The lineage is not behind you — it is within you.', 'by' => 'From the satsang'],
                ['text' => 'A lamp does not argue with the dark; it simply remembers how to burn.', 'by' => 'Lineage teaching'],
                ['text' => 'Where the breath becomes prayer, Kriya begins.', 'by' => 'Lineage teaching'],
            ],
            'title_field' => '{{{ text }}}',
        ]);
        $this->end_controls_section();
    }

    protected function render() {
        $s = $this->get_settings_for_display();
        $quotes = $s['quotes'] ?? [];
        $first = $quotes[0] ?? ['text' => '', 'by' => ''];
        ?>
        <section class="mjkypw-quote" data-mjkypw-quote data-interval="<?php echo esc_attr((int)$s['interval']); ?>">
          <div class="mjkypw-quote-inner">
            <svg class="mjkypw-quote-mark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 14c0-4 3-7 7-8M14 14c0-4 3-7 7-8M3 21h4l2-7H5a2 2 0 0 1-2-2v-3M14 21h4l2-7h-4a2 2 0 0 1-2-2v-3"/></svg>
            <blockquote class="mjkypw-quote-text">&ldquo;<?php echo esc_html($first['text']); ?>&rdquo;</blockquote>
            <div class="mjkypw-quote-by">— <?php echo esc_html($first['by']); ?></div>
            <div class="mjkypw-quote-items" hidden>
              <?php foreach ($quotes as $q): ?>
                <span class="mjkypw-quote-item" data-text="<?php echo esc_attr($q['text']); ?>" data-by="<?php echo esc_attr($q['by']); ?>"></span>
              <?php endforeach; ?>
            </div>
          </div>
        </section>
        <?php
    }
}
