<form role="search" method="get" class="mjkyp-search-form" action="<?php echo esc_url(home_url('/')); ?>">
  <label for="s" class="screen-reader-text"><?php esc_html_e('Search', 'mjkyp'); ?></label>
  <input id="s" type="search" class="mjkyp-input" placeholder="<?php esc_attr_e('Search the sanctuary…', 'mjkyp'); ?>" value="<?php echo esc_attr(get_search_query()); ?>" name="s">
  <button type="submit" class="mjkyp-button mjkyp-button-sm"><?php esc_html_e('Search', 'mjkyp'); ?></button>
</form>
