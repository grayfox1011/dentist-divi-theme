<?php
/**
 * Title: Contact
 * Slug: perla/page-contact
 * Categories: perla-pages
 * Keywords: contact
 * Block Types: core/post-content
 * Post Types: page
 * Viewport Width: 1400
 */
?>
<!-- wp:group {"metadata":{"name":"<?php echo esc_attr__( 'Contact', 'perla' ); ?>"},"align":"full","style":{"spacing":{"padding":{"top":"var:preset|spacing|90","bottom":"var:preset|spacing|90"},"blockGap":"var:preset|spacing|70","margin":{"top":"0","bottom":"0"}}},"backgroundColor":"white","layout":{"type":"constrained"}} -->
<div class="wp-block-group alignfull has-white-background-color has-background" style="margin-top:0;margin-bottom:0;padding-top:var(--wp--preset--spacing--90);padding-bottom:var(--wp--preset--spacing--90)"><!-- wp:columns {"align":"wide","style":{"spacing":{"blockGap":{"top":"var:preset|spacing|70","left":"var:preset|spacing|80"}}}} -->
<div class="wp-block-columns alignwide"><!-- wp:column {"width":"42%","className":"perla-stagger","style":{"spacing":{"blockGap":"var:preset|spacing|40"}}} -->
<div class="wp-block-column perla-stagger" style="flex-basis:42%"><!-- wp:group {"metadata":{"name":"<?php echo esc_attr__( 'Detail', 'perla' ); ?>"},"style":{"spacing":{"blockGap":"var:preset|spacing|40","padding":{"top":"22px","right":"24px","bottom":"22px","left":"24px"}},"border":{"radius":"var(\u002d\u002dwp\u002d\u002dcustom\u002d\u002dradius\u002d\u002dmedium)"}},"backgroundColor":"mist","layout":{"type":"flex","flexWrap":"nowrap","verticalAlignment":"top"}} -->
<div class="wp-block-group has-mist-background-color has-background" style="border-radius:var(--wp--custom--radius--medium);padding-top:22px;padding-right:24px;padding-bottom:22px;padding-left:24px"><!-- wp:image {"width":"20px","height":"20px","sizeSlug":"full","className":"perla-icon perla-icon-small"} -->
<figure class="wp-block-image size-full is-resized perla-icon perla-icon-small"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/images/icon-pin.svg' ) ); ?>" alt="" style="width:20px;height:20px"/></figure>
<!-- /wp:image -->

<!-- wp:group {"style":{"spacing":{"blockGap":"4px"}},"layout":{"type":"default"}} -->
<div class="wp-block-group"><!-- wp:heading {"level":3,"style":{"typography":{"fontSize":"18px"}}} -->
<h3 class="wp-block-heading" style="font-size:18px"><?php echo esc_html__( 'Visit us', 'perla' ); ?></h3>
<!-- /wp:heading -->

<!-- wp:paragraph {"fontSize":"small"} -->
<p class="has-small-font-size"><?php echo esc_html__( '128 Harbor Street, Springfield, IL', 'perla' ); ?></p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:group {"metadata":{"name":"<?php echo esc_attr__( 'Detail', 'perla' ); ?>"},"style":{"spacing":{"blockGap":"var:preset|spacing|40","padding":{"top":"22px","right":"24px","bottom":"22px","left":"24px"}},"border":{"radius":"var(\u002d\u002dwp\u002d\u002dcustom\u002d\u002dradius\u002d\u002dmedium)"}},"backgroundColor":"mist","layout":{"type":"flex","flexWrap":"nowrap","verticalAlignment":"top"}} -->
<div class="wp-block-group has-mist-background-color has-background" style="border-radius:var(--wp--custom--radius--medium);padding-top:22px;padding-right:24px;padding-bottom:22px;padding-left:24px"><!-- wp:image {"width":"20px","height":"20px","sizeSlug":"full","className":"perla-icon perla-icon-small"} -->
<figure class="wp-block-image size-full is-resized perla-icon perla-icon-small"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/images/icon-phone.svg' ) ); ?>" alt="" style="width:20px;height:20px"/></figure>
<!-- /wp:image -->

<!-- wp:group {"style":{"spacing":{"blockGap":"4px"}},"layout":{"type":"default"}} -->
<div class="wp-block-group"><!-- wp:heading {"level":3,"style":{"typography":{"fontSize":"18px"}}} -->
<h3 class="wp-block-heading" style="font-size:18px"><?php echo esc_html__( 'Call us', 'perla' ); ?></h3>
<!-- /wp:heading -->

<!-- wp:paragraph {"fontSize":"small"} -->
<p class="has-small-font-size"><a href="tel:+12175550142"><?php echo esc_html_x( '(217) 555-0142', 'Sample phone number', 'perla' ); ?></a></p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:group {"metadata":{"name":"<?php echo esc_attr__( 'Detail', 'perla' ); ?>"},"style":{"spacing":{"blockGap":"var:preset|spacing|40","padding":{"top":"22px","right":"24px","bottom":"22px","left":"24px"}},"border":{"radius":"var(\u002d\u002dwp\u002d\u002dcustom\u002d\u002dradius\u002d\u002dmedium)"}},"backgroundColor":"mist","layout":{"type":"flex","flexWrap":"nowrap","verticalAlignment":"top"}} -->
<div class="wp-block-group has-mist-background-color has-background" style="border-radius:var(--wp--custom--radius--medium);padding-top:22px;padding-right:24px;padding-bottom:22px;padding-left:24px"><!-- wp:image {"width":"20px","height":"20px","sizeSlug":"full","className":"perla-icon perla-icon-small"} -->
<figure class="wp-block-image size-full is-resized perla-icon perla-icon-small"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/images/icon-mail.svg' ) ); ?>" alt="" style="width:20px;height:20px"/></figure>
<!-- /wp:image -->

<!-- wp:group {"style":{"spacing":{"blockGap":"4px"}},"layout":{"type":"default"}} -->
<div class="wp-block-group"><!-- wp:heading {"level":3,"style":{"typography":{"fontSize":"18px"}}} -->
<h3 class="wp-block-heading" style="font-size:18px"><?php echo esc_html__( 'Email us', 'perla' ); ?></h3>
<!-- /wp:heading -->

<!-- wp:paragraph {"fontSize":"small"} -->
<p class="has-small-font-size"><a href="mailto:smile@example.com"><?php echo esc_html_x( 'smile@example.com', 'Sample e-mail address', 'perla' ); ?></a></p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:group {"metadata":{"name":"<?php echo esc_attr__( 'Detail', 'perla' ); ?>"},"style":{"spacing":{"blockGap":"var:preset|spacing|40","padding":{"top":"22px","right":"24px","bottom":"22px","left":"24px"}},"border":{"radius":"var(\u002d\u002dwp\u002d\u002dcustom\u002d\u002dradius\u002d\u002dmedium)"}},"backgroundColor":"mist","layout":{"type":"flex","flexWrap":"nowrap","verticalAlignment":"top"}} -->
<div class="wp-block-group has-mist-background-color has-background" style="border-radius:var(--wp--custom--radius--medium);padding-top:22px;padding-right:24px;padding-bottom:22px;padding-left:24px"><!-- wp:image {"width":"20px","height":"20px","sizeSlug":"full","className":"perla-icon perla-icon-small"} -->
<figure class="wp-block-image size-full is-resized perla-icon perla-icon-small"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/images/icon-clock.svg' ) ); ?>" alt="" style="width:20px;height:20px"/></figure>
<!-- /wp:image -->

<!-- wp:group {"style":{"spacing":{"blockGap":"4px"}},"layout":{"type":"default"}} -->
<div class="wp-block-group"><!-- wp:heading {"level":3,"style":{"typography":{"fontSize":"18px"}}} -->
<h3 class="wp-block-heading" style="font-size:18px"><?php echo esc_html__( 'Opening hours', 'perla' ); ?></h3>
<!-- /wp:heading -->

<!-- wp:paragraph {"fontSize":"small"} -->
<p class="has-small-font-size"><?php echo esc_html__( 'Mon–Fri 8am–7pm · Sat 9am–2pm', 'perla' ); ?></p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:paragraph {"fontSize":"small"} -->
<p class="has-small-font-size"><?php echo esc_html__( 'In pain? Call before 3pm and we will see you today. We are closed on Sundays, and there is free parking behind the building.', 'perla' ); ?></p>
<!-- /wp:paragraph --></div>
<!-- /wp:column -->

<!-- wp:column {"width":"58%"} -->
<div class="wp-block-column" style="flex-basis:58%"><!-- wp:group {"metadata":{"name":"<?php echo esc_attr__( 'Appointment', 'perla' ); ?>"},"className":"perla-reveal","style":{"spacing":{"blockGap":"var:preset|spacing|40","padding":{"top":"clamp(24px, 3.4vw, 44px)","right":"clamp(24px, 3.4vw, 44px)","bottom":"clamp(24px, 3.4vw, 44px)","left":"clamp(24px, 3.4vw, 44px)"}},"border":{"radius":"var(\u002d\u002dwp\u002d\u002dcustom\u002d\u002dradius\u002d\u002dmedium)"},"shadow":"var:preset|shadow|soft"},"backgroundColor":"white","layout":{"type":"default"}} -->
<div class="wp-block-group perla-reveal has-white-background-color has-background" style="border-radius:var(--wp--custom--radius--medium);padding-top:clamp(24px, 3.4vw, 44px);padding-right:clamp(24px, 3.4vw, 44px);padding-bottom:clamp(24px, 3.4vw, 44px);padding-left:clamp(24px, 3.4vw, 44px);box-shadow:var(--wp--preset--shadow--soft)"><!-- wp:heading {"style":{"typography":{"fontSize":"clamp(24px, 2.2vw, 30px)"}}} -->
<h2 class="wp-block-heading" style="font-size:clamp(24px, 2.2vw, 30px)"><?php echo esc_html__( 'Request an appointment', 'perla' ); ?></h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p><?php echo esc_html__( 'Tell us what you need and when you are free. We will call you back to confirm a time.', 'perla' ); ?></p>
<!-- /wp:paragraph -->

<!-- wp:buttons {"style":{"spacing":{"blockGap":"var:preset|spacing|30"}},"layout":{"type":"flex"}} -->
<div class="wp-block-buttons"><!-- wp:button -->
<div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="tel:+12175550142"><?php echo esc_html__( 'Call the studio', 'perla' ); ?></a></div>
<!-- /wp:button -->

<!-- wp:button {"className":"is-style-outline"} -->
<div class="wp-block-button is-style-outline"><a class="wp-block-button__link wp-element-button" href="mailto:smile@example.com"><?php echo esc_html__( 'Write to us', 'perla' ); ?></a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons -->

<!-- wp:paragraph {"fontSize":"small"} -->
<p class="has-small-font-size"><?php echo esc_html__( 'Would you rather have a form here? Add the form block of your favourite form plugin in place of these buttons.', 'perla' ); ?></p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:column --></div>
<!-- /wp:columns --></div>
<!-- /wp:group -->

<!-- wp:pattern {"slug":"perla/faq"} /-->
