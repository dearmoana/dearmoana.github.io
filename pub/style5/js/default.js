//button hide and show on scroll
$(window).scroll(function(){
	if( $(this).scrollTop() > 10 ){
		$('.scroll-top').fadeIn();
	} else {
		$('.scroll-top').fadeOut();
	}
});

//activation scrollTop with animation
$('.scroll-top').click(function(){
	$('html, body').animate({
		scrollTop: 0
	}, 500);
});

//nav
var nav = (function() {
	var navTimer;
	$('.head-container .nav-items').on('mouseenter', function() {
		if (navTimer) {
			clearTimeout(navTimer);
		}

		$('.head-container').addClass('over');
		TweenMax.to($('.head-container .head-nav'), 0.5, {
			height: 220,
			ease: Cubic.easeOut
		});
	});

	$('.head-container .nav-items').on('focusin', function() {
		if (navTimer) {
			clearTimeout(navTimer);
		}

		$('.head-container').addClass('over');
		TweenMax.to($('.head-container .head-nav'), 0.5, {
			height: 220,
			ease: Cubic.easeOut
		});
	});

	$('.head-container .head-nav').on('mouseleave', function() {
		if (navTimer) {
			clearTimeout(navTimer);
		}

		navTimer = setTimeout(function() {
			$('.head-container').removeClass('over');
			TweenMax.to($('.head-container .head-nav'), 0.3, {
				height: 90,
				ease: Cubic.easeOut,
				onComplete: function() {}
			});
		}, 200);
	});

	$('.head-container .head-nav').on('focusout', function() {
		if (navTimer) {
			clearTimeout(navTimer);
		}

		navTimer = setTimeout(function() {
			$('.head-container').removeClass('over');
			TweenMax.to($('.head-container .head-nav'), 0.3, {
				height: 90,
				ease: Cubic.easeOut,
				onComplete: function() {}
			});
		}, 200);
	});
})();



$(document).ready(function(){
	//$("a[href^='']").prop('href',"javascript:void(0);");
	$("a[href='']").prop('href',"javascript:void(0);");
});


//mobile A
function hasTouch() {
	return 'ontouchstart' in document.documentElement ||
		navigator.maxTouchPoints > 0 ||
		navigator.msMaxTouchPoints > 0;
}

if (hasTouch()) { // remove all the :hover stylesheets
	try { // prevent exception on browsers not supporting DOM styleSheets properly
		for (var si in document.styleSheets) {
			var styleSheet = document.styleSheets[si];
			if (!styleSheet.rules) continue;

			for (var ri = styleSheet.rules.length - 1; ri >= 0; ri--) {
				if (!styleSheet.rules[ri].selectorText) continue;

				if (styleSheet.rules[ri].selectorText.match(':hover')) {
					styleSheet.deleteRule(ri);
				}
			}
		}
	} catch (ex) {}
}
