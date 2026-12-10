/* Accordions */
$(".accordion-title").click(function () {
	$(".accordion-title").removeClass("active");
	$(".accordion-content").slideUp("normal");
	if ($(this).next().is(":hidden") == true) {
		$(this).addClass("active");
		$(this).next().slideDown("normal");
	}

	var click_id = $(this).attr("id");
	if(click_id=='cam_location'){
		new daum.roughmap.Lander({
			"timestamp" : "1581646373591",
			"key" : "x2k5",
			"mapWidth" : "",
			"mapHeight" : ""
		}).render();
	}

	var this_top = $("#accor_top").offset().top;
	$('html').animate({scrollTop : this_top-800}, 100);
});
$(".accordion-content").hide();
$(".show").css('display', 'block');
