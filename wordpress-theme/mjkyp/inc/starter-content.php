<?php
if (!defined('ABSPATH')) exit;

/**
 * MJKYP Starter Content Installer
 *
 * One-click creator for: 17 pages, 6 posts, 4 categories, 2 menus
 * (auto-assigned to Primary + Footer locations), reading-settings,
 * and the Home page pre-populated with the MJKYP Elementor composition.
 *
 * Hook: admin-post.php?action=mjkyp_install (nonce-protected, capability-gated)
 */

function mjkyp_starter_install() {
    if (!current_user_can('manage_options')) wp_die(esc_html__('Insufficient permissions.', 'mjkyp'));
    check_admin_referer('mjkyp_install_starter');

    $result = ['pages' => 0, 'posts' => 0, 'menus' => 0, 'skipped' => 0];

    // ───── 1. Categories ────────────────────────────────────────────
    $cats = ['Practice' => 'practice', 'Reflections' => 'reflections', 'Lineage' => 'lineage', 'Sadhana' => 'sadhana'];
    foreach ($cats as $name => $slug) {
        if (!term_exists($slug, 'category')) {
            wp_insert_term($name, 'category', ['slug' => $slug]);
        }
    }

    // ───── 2. Pages ─────────────────────────────────────────────────
    $home_elementor_json = mjkyp_get_home_elementor_data();

    $pages = [
        ['slug' => 'home',                 'title' => 'Home',                                    'parent' => null, 'template' => 'template-canvas.php', 'content' => '', 'elementor' => $home_elementor_json],
        ['slug' => 'about',                'title' => 'About',                                   'parent' => null, 'content' => mjkyp_starter_about_index()],
        ['slug' => 'mahavatar-babaji',     'title' => 'Mahavatar Babaji',                        'parent' => 'about', 'content' => mjkyp_starter_page_babaji()],
        ['slug' => 'abhijitnath-dada',     'title' => 'Himalayan Kriya Yogi Abhijitnath Dada',   'parent' => 'about', 'content' => mjkyp_starter_page_dada()],
        ['slug' => 'mjkyp',                'title' => 'MJKYP',                                   'parent' => 'about', 'content' => mjkyp_starter_page_mjkyp()],
        ['slug' => 'kriya-yoga',           'title' => 'Kriya Yoga',                              'parent' => 'about', 'content' => mjkyp_starter_page_kriya()],
        ['slug' => 'sampradaya',           'title' => 'Sampradaya',                              'parent' => 'about', 'content' => mjkyp_starter_page_sampradaya()],
        ['slug' => 'nath-sampraday',       'title' => 'Nath Sampraday',                          'parent' => 'about', 'content' => mjkyp_starter_page_nath()],
        ['slug' => 'varkari-sampraday',    'title' => 'Varkari Sampraday',                       'parent' => 'about', 'content' => mjkyp_starter_page_varkari()],
        ['slug' => 'for-sadhak',           'title' => 'For Sadhak',                              'parent' => null,    'content' => mjkyp_starter_page_for_sadhak()],
        ['slug' => 'events',               'title' => 'Events',                                  'parent' => null,    'content' => mjkyp_starter_page_events_index()],
        ['slug' => 'saturday-satsang',          'title' => 'Saturday Live Satsang',              'parent' => 'events', 'content' => mjkyp_starter_event_saturday()],
        ['slug' => 'new-sadhak-registration',   'title' => 'New Sadhak Registration',            'parent' => 'events', 'content' => mjkyp_starter_event_new_sadhak()],
        ['slug' => 'palampur-retreat-2026',     'title' => 'Palampur Spiritual Retreat 2026',    'parent' => 'events', 'content' => mjkyp_starter_event_palampur()],
        ['slug' => 'guru-purnima',              'title' => 'Guru Purnima Observance',            'parent' => 'events', 'content' => mjkyp_starter_event_gurupurnima()],
        ['slug' => 'blog',                 'title' => 'Blog',                                    'parent' => null,    'content' => ''],
        ['slug' => 'contact',              'title' => 'Contact',                                 'parent' => null,    'content' => mjkyp_starter_page_contact()],
    ];

    $ids = [];
    foreach ($pages as $p) {
        $existing = get_page_by_path($p['slug']);
        if ($existing) {
            $ids[$p['slug']] = $existing->ID;
            $result['skipped']++;
            continue;
        }
        $post_id = wp_insert_post([
            'post_title'   => $p['title'],
            'post_name'    => $p['slug'],
            'post_content' => $p['content'],
            'post_status'  => 'publish',
            'post_type'    => 'page',
            'post_author'  => get_current_user_id(),
        ]);
        if (is_wp_error($post_id) || !$post_id) continue;
        $ids[$p['slug']] = $post_id;
        if (!empty($p['template'])) update_post_meta($post_id, '_wp_page_template', $p['template']);

        if (!empty($p['elementor'])) {
            update_post_meta($post_id, '_elementor_edit_mode', 'builder');
            update_post_meta($post_id, '_elementor_template_type', 'wp-page');
            update_post_meta($post_id, '_elementor_version', '3.21.0');
            // _elementor_data expects a JSON string. wp_slash so WP doesn't strip quotes.
            update_post_meta($post_id, '_elementor_data', wp_slash($p['elementor']));
        }
        $result['pages']++;
    }

    // Second pass: set parent relationships now that IDs are known
    foreach ($pages as $p) {
        if (empty($p['parent']) || empty($ids[$p['slug']]) || empty($ids[$p['parent']])) continue;
        wp_update_post(['ID' => $ids[$p['slug']], 'post_parent' => $ids[$p['parent']]]);
    }

    // ───── 3. Blog posts ─────────────────────────────────────────────
    $posts = mjkyp_starter_blog_posts();
    foreach ($posts as $p) {
        $existing = get_page_by_path($p['slug'], OBJECT, 'post');
        if ($existing) { $result['skipped']++; continue; }
        $post_id = wp_insert_post([
            'post_title'   => $p['title'],
            'post_name'    => $p['slug'],
            'post_content' => $p['content'],
            'post_excerpt' => $p['excerpt'],
            'post_status'  => 'publish',
            'post_type'    => 'post',
            'post_author'  => get_current_user_id(),
            'post_date'    => $p['date'],
        ]);
        if (is_wp_error($post_id) || !$post_id) continue;
        $cat = get_term_by('slug', $p['category'], 'category');
        if ($cat) wp_set_object_terms($post_id, [(int) $cat->term_id], 'category');
        $result['posts']++;
    }

    // ───── 4. Menus ──────────────────────────────────────────────────
    $primary_id = mjkyp_starter_make_menu('MJKYP Primary', [
        ['slug' => 'home',       'title' => 'Home',        'parent' => null],
        ['slug' => 'about',      'title' => 'About',       'parent' => null],
        ['slug' => 'mahavatar-babaji',     'title' => 'Mahavatar Babaji',    'parent' => 'about'],
        ['slug' => 'abhijitnath-dada',     'title' => 'Abhijitnath Dada',    'parent' => 'about'],
        ['slug' => 'mjkyp',                'title' => 'MJKYP',               'parent' => 'about'],
        ['slug' => 'kriya-yoga',           'title' => 'Kriya Yoga',          'parent' => 'about'],
        ['slug' => 'sampradaya',           'title' => 'Sampradaya',          'parent' => 'about'],
        ['slug' => 'nath-sampraday',       'title' => 'Nath Sampraday',      'parent' => 'about'],
        ['slug' => 'varkari-sampraday',    'title' => 'Varkari Sampraday',   'parent' => 'about'],
        ['slug' => 'for-sadhak',  'title' => 'For Sadhak',  'parent' => null],
        ['slug' => 'events',      'title' => 'Events',      'parent' => null],
        ['slug' => 'saturday-satsang',          'title' => 'Saturday Satsang',          'parent' => 'events'],
        ['slug' => 'new-sadhak-registration',   'title' => 'New Sadhak Registration',   'parent' => 'events'],
        ['slug' => 'palampur-retreat-2026',     'title' => 'Palampur Retreat 2026',     'parent' => 'events'],
        ['slug' => 'blog',        'title' => 'Blog',        'parent' => null],
        ['slug' => 'contact',     'title' => 'Contact',     'parent' => null],
    ], $ids);

    $footer_id = mjkyp_starter_make_menu('MJKYP Footer', [
        ['slug' => 'about',       'title' => 'About',       'parent' => null],
        ['slug' => 'for-sadhak',  'title' => 'For Sadhak',  'parent' => null],
        ['slug' => 'events',      'title' => 'Events',      'parent' => null],
        ['slug' => 'blog',        'title' => 'Blog',        'parent' => null],
        ['slug' => 'contact',     'title' => 'Contact',     'parent' => null],
    ], $ids);

    if ($primary_id) $result['menus']++;
    if ($footer_id)  $result['menus']++;

    // Assign menus to theme locations
    $locations = (array) get_theme_mod('nav_menu_locations', []);
    if ($primary_id) $locations['primary'] = (int) $primary_id;
    if ($footer_id)  $locations['footer']  = (int) $footer_id;
    set_theme_mod('nav_menu_locations', $locations);

    // ───── 5. Reading settings ───────────────────────────────────────
    if (!empty($ids['home'])) {
        update_option('show_on_front', 'page');
        update_option('page_on_front', (int) $ids['home']);
    }
    if (!empty($ids['blog'])) update_option('page_for_posts', (int) $ids['blog']);

    set_transient('mjkyp_install_result', $result, 60);
    wp_safe_redirect(admin_url('themes.php?page=mjkyp-welcome&installed=1'));
    exit;
}
add_action('admin_post_mjkyp_install_starter', 'mjkyp_starter_install');

/**
 * Build or update a nav menu and return its term id.
 * Handles parent/child by tracking inserted menu-item ids.
 */
function mjkyp_starter_make_menu($menu_name, $items, $page_ids) {
    $menu = wp_get_nav_menu_object($menu_name);
    if (!$menu) {
        $menu_id = wp_create_nav_menu($menu_name);
        if (is_wp_error($menu_id)) return 0;
    } else {
        // Wipe existing items so re-installs are idempotent
        $existing = wp_get_nav_menu_items($menu->term_id);
        if ($existing) foreach ($existing as $it) wp_delete_post($it->ID, true);
        $menu_id = $menu->term_id;
    }

    $slug_to_menu_item_id = [];
    foreach ($items as $idx => $item) {
        if (empty($page_ids[$item['slug']])) continue;
        $parent_menu_item = !empty($item['parent']) && !empty($slug_to_menu_item_id[$item['parent']]) ? (int) $slug_to_menu_item_id[$item['parent']] : 0;
        $new_id = wp_update_nav_menu_item($menu_id, 0, [
            'menu-item-title'     => $item['title'],
            'menu-item-object-id' => (int) $page_ids[$item['slug']],
            'menu-item-object'    => 'page',
            'menu-item-type'      => 'post_type',
            'menu-item-status'    => 'publish',
            'menu-item-parent-id' => $parent_menu_item,
            'menu-item-position'  => $idx + 1,
        ]);
        if (!is_wp_error($new_id)) $slug_to_menu_item_id[$item['slug']] = $new_id;
    }
    return $menu_id;
}

/**
 * Read the bundled Elementor home composition JSON and return just the
 * `content` array as a JSON string for storage in _elementor_data.
 */
function mjkyp_get_home_elementor_data() {
    $path = MJKYP_DIR . '/templates/elementor/home.json';
    if (!file_exists($path)) return '';
    $raw = file_get_contents($path);
    $data = json_decode($raw, true);
    if (!is_array($data) || empty($data['content'])) return '';
    return wp_json_encode($data['content']);
}

/* ───────────── Page body builders (plain HTML, all editable in WP) ───────────── */

function mjkyp_starter_about_index() {
    return '<p>The MJKYP sangha is a living stream of breath, silence and remembrance. Choose a doorway below to step deeper into the parampara.</p>
<ul>
<li><a href="/about/mahavatar-babaji/">Mahavatar Babaji</a></li>
<li><a href="/about/abhijitnath-dada/">Himalayan Kriya Yogi Abhijitnath Dada</a></li>
<li><a href="/about/mjkyp/">MJKYP</a></li>
<li><a href="/about/kriya-yoga/">Kriya Yoga</a></li>
<li><a href="/about/sampradaya/">Sampradaya</a></li>
<li><a href="/about/nath-sampraday/">Nath Sampraday</a></li>
<li><a href="/about/varkari-sampraday/">Varkari Sampraday</a></li>
</ul>';
}

function mjkyp_starter_page_babaji() {
    return '<p><em>The deathless master of the Himalayas.</em></p>
<p>Spoken of in hushed reverence across many lineages, Mahavatar Babaji is honoured as the silent source from whom Kriya Yoga was returned to the world in our age. The MJKYP sangha holds his presence as a living invitation — not a legend behind us, but a stillness already within us.</p>
<h2>A presence, not a biography</h2>
<p>We offer no dates, no claims, no embellishments. What the lineage transmits is not information about Babaji, but the inward silence he points to. To meet him is to meet that silence in yourself.</p>
<h2>Why his name is invoked here</h2>
<p>Every satsang of this parampara begins by bowing inwardly to the source of the teaching. Babaji is invoked as that source — the unbroken thread connecting every breath of every sadhak in this sangha.</p>';
}

function mjkyp_starter_page_dada() {
    return '<p><em>A guide in the lineage.</em></p>
<p>Abhijitnath Dada walks with seekers as an elder brother on the path — pointing again and again to the silence within. His work through MJKYP is to remind every sadhak that the Self they search for is already breathing them.</p>
<h2>A breath-rooted teacher</h2>
<p>Dada\'s teaching is direct, oral, and breath-borne. He does not separate scripture from sitting, or philosophy from practice — the kriya is the philosophy made tangible.</p>
<h2>Saturdays for the world</h2>
<p>Each Saturday at 5:30 PM IST, Dada leads a live inner chakra meditation for universal peace. It is offered freely, for any sincere heart that wishes to sit.</p>
<h2>For the householder</h2>
<p>The path Dada points to is not an escape from life — it is a re-entry into life, with awareness as one\'s constant companion.</p>';
}

function mjkyp_starter_page_mjkyp() {
    return '<p><em>Mahavatar Jyoti Kriya Yog Parivar — our mission &amp; sangha.</em></p>
<p>MJKYP is the living sangha gathered around the teachings of this parampara. It is not an organisation in the ordinary sense — it is a stream of breath, silence and remembrance moving through many sincere lives.</p>
<h2>Our mission</h2>
<ul>
<li>To rekindle inner stillness through the timeless science of Kriya Yoga.</li>
<li>To carry forward the blessings of Mahavatar Babaji and the Nath sampradaya into modern life.</li>
<li>To offer free, accessible satsang and meditation for sincere seekers everywhere.</li>
<li>To nurture a global sangha rooted in compassion, simplicity and self-enquiry.</li>
<li>To preserve the sacred teachings of our parampara in their living, oral, breath-borne form.</li>
</ul>
<h2>Free, accessible, alive</h2>
<p>Our core offerings — the Saturday satsang, the inner chakra meditation, foundational guidance — are offered freely. The sangha runs on dakshina, seva and the natural support of those who walk with us.</p>';
}

function mjkyp_starter_page_kriya() {
    return '<p><em>The science of inner light.</em></p>
<p>Kriya Yoga is the inward action of breath, attention and awareness merging at the spine. It is less a technique to be performed and more a relationship to be entered — between the one who breathes and the silent one who watches the breathing.</p>
<h2>A living transmission</h2>
<p>Kriya is not learned from a page. It is received, breath by breath, in the company of a living teacher. The lineage is the safeguard that keeps the practice from drying into mere mechanics.</p>
<h2>What it asks of you</h2>
<p>Regularity, honesty, and a willingness to sit. The path does not demand belief — it asks for sincerity. The practice itself becomes the proof.</p>';
}

function mjkyp_starter_page_sampradaya() {
    return '<p><em>A living tradition.</em></p>
<p>A sampradaya is a river, not a building. It is the way an awakening passes — unforced, unhurried — from one heart to another across centuries.</p>
<h2>Not an institution</h2>
<p>Sampradayas have no marble walls. Their walls are made of attention, devotion, and the felt presence of those who walked before us.</p>
<h2>Why it matters</h2>
<p>A practice cut from its sampradaya becomes a technique. A practice held by its sampradaya remains a path — alive, corrective, and humbling.</p>';
}

function mjkyp_starter_page_nath() {
    return '<p><em>Yogis of the absolute.</em></p>
<p>The Nathas are a stream of yogis — householders and renunciates, silent ones and wandering ones — devoted to the absolute reality beyond name and form.</p>
<h2>A felt orientation</h2>
<p>To be of the Nathas is less a label than an orientation: the gaze turned inward, the heart turned upward, the breath turned silent.</p>
<h2>In our sangha</h2>
<p>We do not claim to represent the Nath tradition exhaustively. We honour what we have received and walk with humility.</p>';
}

function mjkyp_starter_page_varkari() {
    return '<p><em>The pilgrim devotees.</em></p>
<p>The Varkari path is the path of walking with the Name — toward Pandharpur, toward Vitthal, toward the heart. It is devotion made into footsteps, song made into a way of life.</p>
<h2>Devotion as motion</h2>
<p>The Varkari does not wait for God to arrive. He walks — singing, weeping, laughing — and the walking itself becomes the prayer.</p>
<h2>A neighbouring stream</h2>
<p>The MJKYP sangha holds the Varkari current with deep respect, and many sadhaks find that bhakti and kriya quietly nourish one another.</p>';
}

function mjkyp_starter_page_for_sadhak() {
    return '<p><em>A quiet library for sincere seekers.</em></p>
<p>Practice notes, mantras, glossary, poems, Q&amp;A, and reflections from the sangha — gathered as companions for your sadhana.</p>
<h2>01 — Knowledge Base</h2>
<h3>What is the lineage of MJKYP?</h3>
<p>A stream rooted in Kriya Yoga, honouring Mahavatar Babaji and resonant with the Nath and Varkari currents.</p>
<h3>How do I begin?</h3>
<p>Begin with the New Sadhak Registration, then attend the Saturday satsang. The breath will quietly do the rest.</p>
<h2>02 — Mantra &amp; Sadhana</h2>
<h3>A simple daily sadhana</h3>
<p>Sit at the same time each day. Light a lamp. Watch three slow breaths. Then continue as guided.</p>
<h2>03 — Glossary</h2>
<ul>
<li><strong>Kriya</strong> — the inward action of breath, attention and awareness merging at the spine.</li>
<li><strong>Sampradaya</strong> — a living spiritual tradition transmitted from teacher to disciple.</li>
<li><strong>Sadhak</strong> — a sincere seeker engaged in spiritual practice.</li>
<li><strong>Satsang</strong> — company of truth.</li>
</ul>
<h2>04 — Q &amp; A</h2>
<h3>Do I need any background to begin?</h3>
<p>No. Sincere intention is the only requirement. The path meets you where you are.</p>
<h3>Is there a fee?</h3>
<p>The Saturday satsang and core teachings are offered freely.</p>';
}

function mjkyp_starter_page_events_index() {
    return '<p>Satsangs, retreats &amp; sanatan festivals. Live gatherings of breath and remembrance.</p>
<ul>
<li><a href="/events/saturday-satsang/"><strong>Saturday Live Satsang</strong></a> — every Saturday · 5:30 PM IST</li>
<li><a href="/events/new-sadhak-registration/"><strong>New Sadhak Registration</strong></a> — open year-round</li>
<li><a href="/events/palampur-retreat-2026/"><strong>Palampur Spiritual Retreat 2026</strong></a> — Spring 2026</li>
<li><a href="/events/guru-purnima/"><strong>Guru Purnima Observance</strong></a> — annual</li>
</ul>';
}

function mjkyp_starter_event_saturday() {
    return '<p><em>Every Saturday · 5:30 PM IST · Online &amp; in-person</em></p>
<p>Live inner chakra meditation and discourse for universal peace, broadcast for the worldwide sangha.</p>
<p><a href="https://wa.me/919999999999">WhatsApp the sangha</a> · <a href="/contact/">Contact form</a></p>';
}
function mjkyp_starter_event_new_sadhak() {
    return '<p><em>For seekers stepping into the path for the first time.</em></p>
<p>A simple beginning — your intention is the only requirement. A sevak will reach out with details.</p>
<p><a href="https://wa.me/919999999999">Begin via WhatsApp</a></p>';
}
function mjkyp_starter_event_palampur() {
    return '<p><em>Spring 2026 · Palampur, Himachal Pradesh</em></p>
<p>A residential immersion in the foothills of the Dhauladhar — silence, kriya, satsang and seva, held in the lap of the Himalayas.</p>';
}
function mjkyp_starter_event_gurupurnima() {
    return '<p><em>Annual · Full moon of Ashadha</em></p>
<p>A day to bow inwardly — to the teacher within, to the lineage, to the breath that has carried us here.</p>';
}

function mjkyp_starter_page_contact() {
    return '<p><em>Reach out. We listen.</em></p>
<p>A simple message is enough. Whether you are stepping in for the first time or returning after years — you are welcome.</p>
<ul>
<li><strong>WhatsApp:</strong> <a href="https://wa.me/919999999999">+91 99999 99999</a></li>
<li><strong>Email:</strong> <a href="mailto:sanctuary@mjkyp.org">sanctuary@mjkyp.org</a></li>
<li><strong>YouTube:</strong> <a href="https://www.youtube.com/@KriyaYogiAbhijitnath">@KriyaYogiAbhijitnath</a></li>
<li><strong>Instagram:</strong> <a href="https://www.instagram.com/kriyayogiabhijitnath">@kriyayogiabhijitnath</a></li>
</ul>
<p><em>Drop a WPForms or Contact Form 7 block here to add a styled form.</em></p>';
}

function mjkyp_starter_blog_posts() {
    return [
        ['slug' => 'what-is-kriya-yoga', 'title' => 'What is Kriya Yoga, really?', 'category' => 'practice', 'date' => '2025-06-09 06:00:00',
         'excerpt' => 'Beyond technique — Kriya is a relationship between the breath, the spine, and the silent witness behind both.',
         'content' => '<p>Beyond technique — Kriya is a relationship between the breath, the spine, and the silent witness behind both.</p><p>The lineage does not ask us to believe anything. It asks us to sit, to listen, and to keep showing up.</p><blockquote><p><em>"Where the breath becomes prayer, Kriya begins."</em></p></blockquote>'],
        ['slug' => 'the-saturday-thread', 'title' => 'The Saturday Thread — Why we sit together', 'category' => 'reflections', 'date' => '2025-06-02 06:00:00',
         'excerpt' => 'A reflection on why one weekly hour of shared silence can quietly rearrange a life.',
         'content' => '<p>The sangha gathers each Saturday at 5:30 PM IST — not as a class, but as a remembrance. One breath, one room, one quiet sky inside the chest.</p>'],
        ['slug' => 'lineage-not-institution', 'title' => 'Lineage, not institution', 'category' => 'lineage', 'date' => '2025-05-26 06:00:00',
         'excerpt' => 'A sampradaya is a river, not a building.',
         'content' => '<p>A sampradaya is a river, not a building. Notes on how a living tradition transmits itself — through small fidelities: a regular seat, a humble breath, an honest question.</p>'],
        ['slug' => 'the-lamp-and-the-breath', 'title' => 'The lamp and the breath', 'category' => 'sadhana', 'date' => '2025-05-19 06:00:00',
         'excerpt' => 'On the diya as a daily teacher of attention.',
         'content' => '<p>Light one before you sit. Let it become the third presence in the room: you, your breath, and the quiet witness of the flame.</p>'],
        ['slug' => 'householder-yogi', 'title' => 'The householder yogi', 'category' => 'practice', 'date' => '2025-05-12 06:00:00',
         'excerpt' => 'You do not have to leave your life to enter the path.',
         'content' => '<p>The path is hidden inside your life — between two emails, at the edge of a tired evening, in the moment before sleep.</p>'],
        ['slug' => 'one-breath-one-world', 'title' => 'One breath, one world', 'category' => 'reflections', 'date' => '2025-05-05 06:00:00',
         'excerpt' => 'On meditation as an offering.',
         'content' => '<p>The Saturday satsang ends with one such offering: a moment of silence pointed outward, like a lamp held up to the dark.</p>'],
    ];
}

/* ───────────── Welcome screen ───────────── */

function mjkyp_register_welcome_screen() {
    add_theme_page(
        __('MJKYP Setup', 'mjkyp'),
        __('MJKYP Setup', 'mjkyp'),
        'manage_options',
        'mjkyp-welcome',
        'mjkyp_render_welcome_screen'
    );
}
add_action('admin_menu', 'mjkyp_register_welcome_screen');

function mjkyp_render_welcome_screen() {
    $just_installed = !empty($_GET['installed']);
    $result = get_transient('mjkyp_install_result');
    if ($just_installed) delete_transient('mjkyp_install_result');
    $logo_set = has_custom_logo();
    $menu_set = has_nav_menu('primary');
    $home_set = (int) get_option('page_on_front');
    ?>
    <div class="wrap" style="max-width:880px">
      <h1 style="font-size:1.8em">🪷 <?php esc_html_e('MJKYP — Digital Sanctuary', 'mjkyp'); ?></h1>
      <p style="font-size:1.05em;color:#555"><?php esc_html_e('One-click setup for the MJKYP sangha site — pages, posts, menus and home page composition.', 'mjkyp'); ?></p>

      <?php if ($just_installed && is_array($result)) : ?>
        <div class="notice notice-success" style="padding:1em">
          <p><strong><?php esc_html_e('Starter content installed!', 'mjkyp'); ?></strong></p>
          <ul style="margin-left:1.4em;list-style:disc">
            <li><?php printf(esc_html__('%d pages created', 'mjkyp'), (int) $result['pages']); ?></li>
            <li><?php printf(esc_html__('%d blog posts created', 'mjkyp'), (int) $result['posts']); ?></li>
            <li><?php printf(esc_html__('%d menus created and assigned to Primary + Footer locations', 'mjkyp'), (int) $result['menus']); ?></li>
            <?php if (!empty($result['skipped'])) : ?><li><?php printf(esc_html__('%d items already existed and were skipped', 'mjkyp'), (int) $result['skipped']); ?></li><?php endif; ?>
          </ul>
          <p>
            <a class="button button-primary" href="<?php echo esc_url(home_url('/')); ?>" target="_blank"><?php esc_html_e('View site', 'mjkyp'); ?></a>
            <a class="button" href="<?php echo esc_url(admin_url('nav-menus.php')); ?>"><?php esc_html_e('Edit menus', 'mjkyp'); ?></a>
            <a class="button" href="<?php echo esc_url(admin_url('customize.php?autofocus[panel]=mjkyp_panel')); ?>"><?php esc_html_e('Open Customizer', 'mjkyp'); ?></a>
          </p>
        </div>
      <?php endif; ?>

      <div class="card" style="max-width:none;padding:1.5em;margin-top:1em">
        <h2 style="margin-top:0">1. <?php esc_html_e('Install starter content', 'mjkyp'); ?></h2>
        <p><?php esc_html_e('Creates 17 sample pages (Home with Elementor composition pre-built, About + 7 lineage children, For Sadhak, Events + 4 children, Blog, Contact), 6 blog posts across 4 categories, 2 menus (Primary + Footer) auto-assigned to theme locations, and sets your Home page and Blog index.', 'mjkyp'); ?></p>
        <form method="post" action="<?php echo esc_url(admin_url('admin-post.php')); ?>" style="display:inline">
          <?php wp_nonce_field('mjkyp_install_starter'); ?>
          <input type="hidden" name="action" value="mjkyp_install_starter">
          <button type="submit" class="button button-primary button-hero"><?php esc_html_e('Install starter content', 'mjkyp'); ?></button>
        </form>
        <p style="color:#666;font-size:.92em;margin-top:1em"><?php esc_html_e('Safe to run multiple times — existing pages and menus are detected and skipped or overwritten where appropriate. The Home page needs the “MJKYP — Elementor Widgets” plugin active for the cinematic hero, countdown and other widgets to render. Otherwise the page will appear empty.', 'mjkyp'); ?></p>
      </div>

      <div class="card" style="max-width:none;padding:1.5em;margin-top:1em">
        <h2 style="margin-top:0">2. <?php esc_html_e('Branding checklist', 'mjkyp'); ?></h2>
        <ol style="font-size:1.02em">
          <li><a href="<?php echo esc_url(admin_url('customize.php?autofocus[section]=title_tagline')); ?>"><?php esc_html_e('Upload logo &amp; set site name', 'mjkyp'); ?></a> <?php echo $logo_set ? '<span style="color:#22863a;font-weight:600">✓</span>' : ''; ?></li>
          <li><a href="<?php echo esc_url(admin_url('nav-menus.php')); ?>"><?php esc_html_e('Edit menus (drag, rename, add/remove items)', 'mjkyp'); ?></a> <?php echo $menu_set ? '<span style="color:#22863a;font-weight:600">✓ assigned</span>' : '<span style="color:#b32d2e">— run step 1 first</span>'; ?></li>
          <li><a href="<?php echo esc_url(admin_url('customize.php?autofocus[panel]=mjkyp_panel')); ?>"><?php esc_html_e('Tune header, footer, colors &amp; CTA', 'mjkyp'); ?></a></li>
          <li><a href="<?php echo esc_url(admin_url('options-reading.php')); ?>"><?php esc_html_e('Reading settings (Home/Blog assignment)', 'mjkyp'); ?></a> <?php echo $home_set ? '<span style="color:#22863a;font-weight:600">✓</span>' : ''; ?></li>
        </ol>
      </div>

      <div class="card" style="max-width:none;padding:1.5em;margin-top:1em">
        <h2 style="margin-top:0">3. <?php esc_html_e('Plugins', 'mjkyp'); ?></h2>
        <p><strong><?php esc_html_e('Elementor', 'mjkyp'); ?></strong> — <?php echo did_action('elementor/loaded') ? '<span style="color:#22863a">✓ active</span>' : '<span style="color:#b32d2e">— please install &amp; activate</span>'; ?></p>
        <p><strong><?php esc_html_e('MJKYP — Elementor Widgets', 'mjkyp'); ?></strong> — <?php echo class_exists('MJKYP_Hero_Widget') || defined('MJKYPEW_VERSION') ? '<span style="color:#22863a">✓ active</span>' : '<span style="color:#b32d2e">— upload &amp; activate the companion plugin</span>'; ?></p>
      </div>
    </div>
    <?php
}

/* On theme activation, redirect to welcome screen on first run. */
function mjkyp_after_switch_theme() {
    if (is_admin()) {
        set_transient('mjkyp_activation_redirect', 1, 30);
    }
}
add_action('after_switch_theme', 'mjkyp_after_switch_theme');

function mjkyp_maybe_redirect_to_welcome() {
    if (!get_transient('mjkyp_activation_redirect')) return;
    delete_transient('mjkyp_activation_redirect');
    if (wp_doing_ajax() || isset($_GET['activate-multi'])) return;
    if (!current_user_can('manage_options')) return;
    wp_safe_redirect(admin_url('themes.php?page=mjkyp-welcome'));
    exit;
}
add_action('admin_init', 'mjkyp_maybe_redirect_to_welcome');
