<?php
if (!defined('ABSPATH')) exit;

class MJKYP_Lotus_Divider_Widget extends \Elementor\Widget_Base {
    public function get_name() { return 'mjkyp_lotus_divider'; }
    public function get_title() { return __('Lotus Divider', 'mjkyp'); }
    public function get_icon() { return 'eicon-divider-shape'; }
    public function get_categories() { return ['mjkyp']; }
    public function get_keywords() { return ['mjkyp','lotus','divider','separator','spiritual']; }

    protected function register_controls() {
        $this->start_controls_section('content', ['label' => __('Divider', 'mjkyp')]);
        $this->add_control('label', [
            'label' => __('Label (optional)', 'mjkyp'),
            'type' => \Elementor\Controls_Manager::TEXT,
            'default' => '',
            'placeholder' => __('e.g. Our Mission', 'mjkyp'),
        ]);
        $this->add_control('size', [
            'label' => __('Lotus size', 'mjkyp'),
            'type' => \Elementor\Controls_Manager::NUMBER,
            'default' => 24,
            'min' => 12, 'max' => 96,
        ]);
        $this->add_control('align', [
            'label' => __('Alignment', 'mjkyp'),
            'type' => \Elementor\Controls_Manager::CHOOSE,
            'options' => [
                'flex-start' => ['title' => __('Left', 'mjkyp'),   'icon' => 'eicon-text-align-left'],
                'center'     => ['title' => __('Center', 'mjkyp'), 'icon' => 'eicon-text-align-center'],
                'flex-end'   => ['title' => __('Right', 'mjkyp'),  'icon' => 'eicon-text-align-right'],
            ],
            'default' => 'flex-start',
            'selectors' => ['{{WRAPPER}} .mjkypw-divider' => 'justify-content: {{VALUE}}'],
        ]);
        $this->end_controls_section();
    }

    protected function render() {
        $s = $this->get_settings_for_display();
        $label = $s['label'];
        $size  = max(12, (int) ($s['size'] ?? 24));
        echo '<div class="mjkypw-divider">';
        echo '<span class="mjkypw-divider-line"></span>';
        echo '<span class="mjkypw-divider-mark">' . mjkypew_lotus_svg($size) . '</span>';
        if ($label) echo '<span class="mjkypw-divider-label">' . esc_html($label) . '</span>';
        echo '<span class="mjkypw-divider-line"></span>';
        echo '</div>';
    }
}
