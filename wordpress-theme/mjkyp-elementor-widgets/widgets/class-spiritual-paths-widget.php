<?php
if (!defined('ABSPATH')) exit;

class MJKYP_Spiritual_Paths_Widget extends \Elementor\Widget_Base {
    public function get_name() { return 'mjkyp_spiritual_paths'; }
    public function get_title() { return __('Spiritual Paths Grid', 'mjkyp'); }
    public function get_icon() { return 'eicon-posts-grid'; }
    public function get_categories() { return ['mjkyp']; }

    protected function register_controls() {
        $this->start_controls_section('content', ['label' => __('Content', 'mjkyp')]);
        $this->add_control('eyebrow', ['label' => __('Eyebrow', 'mjkyp'), 'type' => \Elementor\Controls_Manager::TEXT, 'default' => __('Spiritual Paths', 'mjkyp')]);
        $this->add_control('title',   ['label' => __('Title', 'mjkyp'),   'type' => \Elementor\Controls_Manager::TEXT, 'default' => __('Streams of the one river.', 'mjkyp')]);
        $this->add_control('lede',    ['label' => __('Description', 'mjkyp'), 'type' => \Elementor\Controls_Manager::TEXTAREA, 'default' => __('The MJKYP sangha bows to these living currents and walks alongside them with humility.', 'mjkyp')]);

        $rep = new \Elementor\Repeater();
        $rep->add_control('image',    ['label' => __('Image', 'mjkyp'),    'type' => \Elementor\Controls_Manager::MEDIA]);
        $rep->add_control('sanskrit', ['label' => __('Sanskrit', 'mjkyp'), 'type' => \Elementor\Controls_Manager::TEXT]);
        $rep->add_control('title',    ['label' => __('Title', 'mjkyp'),    'type' => \Elementor\Controls_Manager::TEXT]);
        $rep->add_control('blurb',    ['label' => __('Blurb', 'mjkyp'),    'type' => \Elementor\Controls_Manager::TEXTAREA]);
        $rep->add_control('url',      ['label' => __('Link', 'mjkyp'),     'type' => \Elementor\Controls_Manager::URL]);
        $this->add_control('paths', [
            'label' => __('Paths', 'mjkyp'),
            'type'  => \Elementor\Controls_Manager::REPEATER,
            'fields' => $rep->get_controls(),
            'default' => [
                ['title' => 'Kriya Yoga',        'sanskrit' => 'क्रिया योग',          'blurb' => 'The breath-borne science of inner light, transmitted living teacher to living student.', 'url' => ['url' => '/about/kriya-yoga/']],
                ['title' => 'Nath Sampraday',    'sanskrit' => 'नाथ सम्प्रदाय',        'blurb' => 'Yogis of the absolute — a stream rooted in the timeless.',                              'url' => ['url' => '/about/nath-sampraday/']],
                ['title' => 'Varkari Sampraday', 'sanskrit' => 'वारकरी सम्प्रदाय',     'blurb' => 'The pilgrim devotees — a path of song and surrender.',                                   'url' => ['url' => '/about/varkari-sampraday/']],
                ['title' => 'Sampradaya',        'sanskrit' => 'सम्प्रदाय',                  'blurb' => 'A living tradition — a current that passes from heart to heart.',                       'url' => ['url' => '/about/sampradaya/']],
            ],
            'title_field' => '{{{ title }}}',
        ]);
        $this->end_controls_section();
    }

    protected function render() {
        $s = $this->get_settings_for_display();
        ?>
        <section class="mjkypw-paths">
          <div class="mjkypw-paths-head">
            <?php echo mjkypew_lotus_svg(24); ?>
            <div style="font-size:11px;letter-spacing:.3em;text-transform:uppercase;color:#d2391a;font-weight:600;margin:.5rem 0"><?php echo esc_html($s['eyebrow']); ?></div>
            <h2><?php echo esc_html($s['title']); ?></h2>
            <?php if ($s['lede']): ?><p><?php echo esc_html($s['lede']); ?></p><?php endif; ?>
          </div>
          <div class="mjkypw-paths-grid">
            <?php foreach (($s['paths'] ?? []) as $p):
              $img = $p['image']['url'] ?? '';
              $url = $p['url']['url']   ?? '#';
              $target = !empty($p['url']['is_external']) ? ' target="_blank" rel="noopener"' : '';
            ?>
              <a class="mjkypw-path-card" href="<?php echo esc_url($url); ?>"<?php echo $target; ?>>
                <?php if ($img): ?><img src="<?php echo esc_url($img); ?>" alt="<?php echo esc_attr($p['title']); ?>" loading="lazy"><?php endif; ?>
                <div class="mjkypw-path-body">
                  <?php if (!empty($p['sanskrit'])): ?><div class="mjkypw-path-sanskrit"><?php echo esc_html($p['sanskrit']); ?></div><?php endif; ?>
                  <div class="mjkypw-path-title"><?php echo esc_html($p['title']); ?></div>
                  <?php if (!empty($p['blurb'])): ?><p class="mjkypw-path-blurb"><?php echo esc_html($p['blurb']); ?></p><?php endif; ?>
                </div>
              </a>
            <?php endforeach; ?>
          </div>
        </section>
        <?php
    }
}
