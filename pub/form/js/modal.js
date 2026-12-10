// Click function for show the Modal
$(".show").on("click", function() {
	$(".mask").addClass("modal-active");
	$('body').css("overflowY","hidden");
});

// Function for close the Modal
function closeModal() {
	$(".mask").removeClass("modal-active");
	$('body').css("overflowY","auto");
}

// Call the closeModal function on the clicks/keyboard
$(".modal-close, .mask").on("click", function() {
	closeModal();
});

$(document).keyup(function(e) {
	if (e.keyCode == 27) {
		closeModal();
	}
});
