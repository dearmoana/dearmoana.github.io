jQuery(document).ready(function(){
	$('.push-show').click(function(){
		$('#push-show').toggleClass('clicked');
		$('#container').toggleClass('push');
		$('.push-type').toggleClass('open');
	});
});
