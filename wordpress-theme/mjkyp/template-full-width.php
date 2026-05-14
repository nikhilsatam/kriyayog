<?php
/**
 * Template Name: MJKYP — Full Width (with header & footer)
 */
get_header();
while (have_posts()) : the_post(); the_content(); endwhile;
get_footer();
