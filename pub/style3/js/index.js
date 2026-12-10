/*global $, document, setTimeout, i*/
$(document).ready(function () {
	'use strict';
	var slide = $('.slide')
		, slideAelements = $('.slide-a-child')
		, slideBelements = $('.slide-b-child')
		, slideCelements = $('.slide-c-child')
		, slideDelements = $('.slide-d-child')
		, replay = $('button.replay');
	slide.each(function (i) {
		if (i < 3) {
			setTimeout(function () {
				slide.eq(i).fadeOut();
			}, 5000 * (i + 1));
		}
	});

	function animateSlideA() {
		$(".slide").removeAttr("style");
		$(".slide_class").removeClass("is-visible");
		$(".slide-d-child").removeClass("is-visible");
		slideAelements.each(function (i) {
			setTimeout(function () {
				slideAelements.eq(i).addClass('is-visible');
			}, 300 * (i + 1));
		});
		setTimeout(function () {
			animateSlideB();
		}, 5000);
	}

	function animateSlideB() {
		$(".slide").removeAttr("style");
		$(".slide_class").removeClass("is-visible");
		$(".slide-d-child").removeClass("is-visible");
		slideBelements.each(function (i) {
			setTimeout(function () {
				slideBelements.eq(i).addClass('is-visible');
			}, 300 * (i + 1));
		});
		setTimeout(function () {
			animateSlideC();
		}, 5000);
	}

	function animateSlideC() {
		$(".slide").removeAttr("style");
		$(".slide_class").removeClass("is-visible");
		$(".slide-d-child").removeClass("is-visible");
		slideCelements.each(function (i) {
			setTimeout(function () {
				slideCelements.eq(i).addClass('is-visible');
			}, 150 * (i + 1));
		});
		setTimeout(function () {
			animateSlideD();
		}, 5000);
	}

	function animateSlideD() {
		$(".slide").removeAttr("style");
		$(".slide_class").removeClass("is-visible");
		$(".slide-d-child").removeClass("is-visible");
		slideDelements.each(function (i) {
			setTimeout(function () {
				slideDelements.eq(i).addClass('is-visible');
			}, 300 * (i + 1));
		});
		setTimeout(function () {
			animateSlideA();
		}, 5000);
	}
	animateSlideA();

	replay.on('click', function () {
		location.reload(true);
	});
});

/*intro*/
function start_img_slider() {
	var images = $('li')
		, count = images.length
		, transitions = 1;
	TweenMax.set(images, {
		autoAlpha: 0
	});
	TweenMax.set($(".active"), {
		autoAlpha: 1
	});

	function fadeImage() {
		var active = $(".active")
			, next = active.next();
		TweenMax.set(active, {
			autoAlpha: 0
			, className: "-=active"
		});
		TweenMax.set(next, {
			autoAlpha: 1
			, className: '+=active'
			, onComplete: nextImage
		});-
		transitions++;
		console.log(count);
	}
	setTimeout(fadeImage, 0);

	function nextImage() {
		if (transitions < count) {
			//fadeImage().delay(1000);
			setTimeout(fadeImage, 250);
		}
		else {
			//transitions = 0;
			TweenMax.set(images[0], {
				autoAlpha: 1
				, className: '+=active'
			});
			//setTimeout(fadeImage,100);
			setTimeout(function () {
				location.href = 'main.html';
			}, 100);
		}
	}
}