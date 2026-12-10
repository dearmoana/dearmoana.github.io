/*
var nav = (function() {
	var navTimer;
	$('.head-nav .depth').on('mouseenter', function() {
		if (navTimer) {
			clearTimeout(navTimer);
		}

		$('.head-nav').addClass('over');
		TweenMax.to($('.head-nav .hor-nav'), 0.5, {
			height: 400,
			ease: Cubic.easeOut
		});
	});

	$('.head-nav .depth').on('focusin', function() {
		if (navTimer) {
			clearTimeout(navTimer);
		}

		$('.head-nav').addClass('over');
		TweenMax.to($('.head-nav .hor-nav'), 0.5, {
			height: 400,
			ease: Cubic.easeOut
		});
	});

	$('.head-nav .hor-nav').on('mouseleave', function() {
		if (navTimer) {
			clearTimeout(navTimer);
		}

		navTimer = setTimeout(function() {
			$('.head-nav').removeClass('over');
			TweenMax.to($('.head-nav .hor-nav'), 0.5, {
				height: 120,
				ease: Cubic.easeOut,
				onComplete: function() {}
			});
		}, 200);
	});

	$('.head-nav .hor-nav').on('focusout', function() {
		if (navTimer) {
			clearTimeout(navTimer);
		}

		navTimer = setTimeout(function() {
			$('.head-nav').removeClass('over');
			TweenMax.to($('.head-nav .hor-nav'), 0.5, {
				height: 120,
				ease: Cubic.easeOut,
				onComplete: function() {}
			});
		}, 200);
	});
})();
*/


$(window).scroll(function() {
	var scroll = $(window).scrollTop();
	if (scroll >= 1) {
		$("#header").addClass("header-ctrl");
	} else {
		$("#header").removeClass("header-ctrl");
	}

	//button hide and show on scroll
	if( $(this).scrollTop() > 150 ){
		$('.tothe-top').fadeIn();
	} else {
		$('.tothe-top').fadeOut();
	}
});



//activation scrollTop with animation
$('.tothe-top').click(function(){
	$('html, body').animate({
		scrollTop: 0
	}, 500);
});



$(document).ready(function(){
	/*A*/
	//$("a[href^='']").prop('href',"javascript:void(0);");
	$("a[href='']").prop('href',"javascript:void(0);");

	/*
	$("a").on("click touchend", function(e) {
		var el = $(this);
		var link = el.attr("href");
		window.location = link;
	});
	*/
});




$(document).ready(function() {

});
