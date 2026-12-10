/* Accordions */
jQuery(document).ready(function ($) {
	$(".accor-nav-title").click(function () {
		$(".accor-nav-title").removeClass("active");
		$(".accor-nav-content").slideUp("normal");
		if ($(this).next().is(":hidden") == true) {
			$(this).addClass("active");
			$(this).next().slideDown("normal");
		}
	});
	$(".accor-nav-content").hide();
});

jQuery(document).ready(function ($) {
	$(".accor-cs-title").click(function () {
		$(".accor-cs-title").removeClass("active");
		$(".accor-cs-content").slideUp("fast");
		if ($(this).next().is(":hidden") == true) {
			$(this).addClass("active");
			$(this).next().slideDown("fast");
		}
	});
	$(".accor-cs-content").hide();
});

jQuery(document).ready(function ($) {
	$(".accor-etc-title").click(function () {
		$(".accor-etc-title").removeClass("active");
		$(".accor-etc-content").slideUp("normal");
		if ($(this).next().is(":hidden") == true) {
			$(this).addClass("active");
			$(this).next().slideDown("normal");
		}
	});
	$(".accor-etc-content").hide();
});
