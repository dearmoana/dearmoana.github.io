var dropdowns = $(".select-dropdown");

// Onclick on a dropdown, toggle visibility
dropdowns.find(".select-dropdown-current").click(function() {
	var target_select = $(this).parents().children(":eq(1)").children(":eq(0)").css("display");
	dropdowns.find(".select-dropdown-wrapper .select-dropdown-items").hide();
	$(this).next().children().toggle();
	if (target_select=='block') $(".select-dropdown .select-dropdown-wrapper .select-dropdown-items").hide();
});

// Clic handler for dropdown
dropdowns.find(".select-dropdown-wrapper .select-dropdown-items li a").click(function() {
	var leSpan = $(this).parents(".select-dropdown").find(".select-dropdown-current a");

	// Remove selected class
	$(this).parents(".select-dropdown").find('.select-dropdown-wrapper a').each(function() {
		$(this).removeClass('selected');
	});

	// Update selected value
	leSpan.html($(this).html());

	// If back to default, remove selected class else addclass on right element
	if ($(this).hasClass('default')) {
		leSpan.removeClass('selected')
	} else {
		leSpan.addClass('selected');
		$(this).addClass('selected');
	}

	// Close dropdown
	$(this).parents(".select-dropdown-items").hide();
});

// Close all dropdown onclick on another element
$(document).bind('click', function(e) {
	if (!$(e.target).parents().hasClass("select-dropdown")) $(".select-dropdown .select-dropdown-wrapper .select-dropdown-items").hide();
});
