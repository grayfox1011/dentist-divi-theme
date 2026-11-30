<?php
/**
 * Title: Front page
 * Slug: perla/front-page
 * Inserter: no
 * Viewport Width: 1400
 */
?>
<?php if ( perla_big_boss() ) : ?>
<!-- wp:post-content {"align":"full","className":"perla-content","layout":{"type":"constrained"}} /-->
<?php elseif ( is_home() && is_paged() ) : ?>
<!-- wp:pattern {"slug":"perla/blog-header"} /-->

<!-- wp:pattern {"slug":"perla/posts-loop"} /-->
<?php elseif ( is_home() ) : ?>
<!-- wp:pattern {"slug":"perla/hero"} /-->

<!-- wp:pattern {"slug":"perla/stats"} /-->

<!-- wp:pattern {"slug":"perla/services"} /-->

<!-- wp:pattern {"slug":"perla/about"} /-->

<!-- wp:pattern {"slug":"perla/steps"} /-->

<!-- wp:pattern {"slug":"perla/before-after"} /-->

<!-- wp:pattern {"slug":"perla/team"} /-->

<!-- wp:pattern {"slug":"perla/testimonials"} /-->

<!-- wp:group {"metadata":{"name":"<?php echo esc_attr__( 'Journal', 'perla' ); ?>"},"align":"full","style":{"spacing":{"padding":{"top":"var:preset|spacing|90","bottom":"var:preset|spacing|90"},"blockGap":"var:preset|spacing|70","margin":{"top":"0","bottom":"0"}}},"backgroundColor":"white","layout":{"type":"constrained"}} -->
<div class="wp-block-group alignfull has-white-background-color has-background" style="margin-top:0;margin-bottom:0;padding-top:var(--wp--preset--spacing--90);padding-bottom:var(--wp--preset--spacing--90)"><!-- wp:group {"metadata":{"name":"<?php echo esc_attr__( 'Journal intro', 'perla' ); ?>"},"align":"wide","style":{"spacing":{"blockGap":"var:preset|spacing|50"}},"layout":{"type":"flex","flexWrap":"wrap","justifyContent":"space-between","verticalAlignment":"bottom"}} -->
<div class="wp-block-group alignwide"><!-- wp:group {"className":"perla-stagger","style":{"spacing":{"blockGap":"var:preset|spacing|40"}},"layout":{"type":"default"}} -->
<div class="wp-block-group perla-stagger"><!-- wp:paragraph {"className":"is-style-perla-eyebrow"} -->
<p class="is-style-perla-eyebrow"><?php echo esc_html__( 'From our journal', 'perla' ); ?></p>
<!-- /wp:paragraph -->

<!-- wp:heading {"className":"perla-split"} -->
<h2 class="wp-block-heading perla-split"><?php echo esc_html__( 'Things patients ask us', 'perla' ); ?></h2>
<!-- /wp:heading --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:query {"queryId":1,"query":{"perPage":9,"pages":0,"offset":0,"postType":"post","order":"desc","orderBy":"date","author":"","search":"","exclude":[],"sticky":"","inherit":true},"align":"wide"} -->
<div class="wp-block-query alignwide"><!-- wp:post-template {"className":"perla-reveal","style":{"spacing":{"blockGap":"var:preset|spacing|50"}},"layout":{"type":"grid","minimumColumnWidth":"300px"}} -->
<!-- wp:group {"className":"perla-post-card","style":{"spacing":{"blockGap":"0"},"border":{"radius":"var(\u002d\u002dwp\u002d\u002dcustom\u002d\u002dradius\u002d\u002dmedium)","width":"1px","color":"var(\u002d\u002dwp\u002d\u002dpreset\u002d\u002dcolor\u002d\u002dline)","style":"solid"}},"backgroundColor":"white","layout":{"type":"default"}} -->
<div class="wp-block-group perla-post-card has-border-color has-white-background-color has-background" style="border-color:var(--wp--preset--color--line);border-style:solid;border-width:1px;border-radius:var(--wp--custom--radius--medium)"><!-- wp:post-featured-image {"isLink":true,"aspectRatio":"16/10","style":{"border":{"radius":"0px"}}} /-->

<!-- wp:group {"style":{"spacing":{"blockGap":"8px","padding":{"top":"20px","right":"22px","bottom":"22px","left":"22px"}}},"layout":{"type":"default"}} -->
<div class="wp-block-group" style="padding-top:20px;padding-right:22px;padding-bottom:22px;padding-left:22px"><!-- wp:post-title {"level":3,"isLink":true,"style":{"typography":{"fontSize":"20px","lineHeight":"1.3"}}} /-->

<!-- wp:group {"style":{"spacing":{"blockGap":"8px"}},"layout":{"type":"flex","flexWrap":"wrap","verticalAlignment":"center"}} -->
<div class="wp-block-group"><!-- wp:post-date /-->

<!-- wp:post-terms {"term":"category"} /--></div>
<!-- /wp:group -->

<!-- wp:post-excerpt {"moreText":"<?php echo esc_attr__( 'Read more', 'perla' ); ?>","excerptLength":22} /--></div>
<!-- /wp:group --></div>
<!-- /wp:group -->
<!-- /wp:post-template -->

<!-- wp:query-pagination {"paginationArrow":"arrow","style":{"spacing":{"margin":{"top":"var:preset|spacing|70"}}},"layout":{"type":"flex","justifyContent":"center"}} -->
<!-- wp:query-pagination-previous /-->

<!-- wp:query-pagination-numbers /-->

<!-- wp:query-pagination-next /-->
<!-- /wp:query-pagination -->

<!-- wp:query-no-results -->
<!-- wp:paragraph {"align":"center"} -->
<p class="has-text-align-center"><?php echo esc_html__( 'Your latest posts will be shown here.', 'perla' ); ?></p>
<!-- /wp:paragraph -->
<!-- /wp:query-no-results --></div>
<!-- /wp:query --></div>
<!-- /wp:group -->

<!-- wp:pattern {"slug":"perla/faq"} /-->

<!-- wp:pattern {"slug":"perla/cta"} /-->
<?php else : ?>
<!-- wp:pattern {"slug":"perla/hero"} /-->

<!-- wp:pattern {"slug":"perla/stats"} /-->

<!-- wp:pattern {"slug":"perla/services"} /-->

<!-- wp:pattern {"slug":"perla/about"} /-->

<!-- wp:pattern {"slug":"perla/steps"} /-->

<!-- wp:pattern {"slug":"perla/before-after"} /-->

<!-- wp:pattern {"slug":"perla/team"} /-->

<!-- wp:pattern {"slug":"perla/testimonials"} /-->

<!-- wp:pattern {"slug":"perla/latest-posts"} /-->

<!-- wp:pattern {"slug":"perla/faq"} /-->

<!-- wp:pattern {"slug":"perla/cta"} /-->
<?php endif; ?>
