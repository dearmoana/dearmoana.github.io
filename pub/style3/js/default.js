//nav
$(window).load(function () {
  $(".nav-inner-header-icon").click(function () {
    $(this).toggleClass("nav-inner-header-icon-click nav-inner-header-icon-out");
    $(".nav-inner-nav").slideToggle(250);
    $(".nav-modal").slideToggle(250);
  });
  $(".nav-inner-nav").click(function () {
    $(".nav-inner-header-icon").toggleClass("nav-inner-header-icon-click nav-inner-header-icon-out");
    $(".nav-inner-nav").slideToggle(250);
    $(".nav-modal").slideToggle(250);
  });
  $(".nav-modal span").each(function (index) {
    $(this).css({
      'animation-delay': (index / 10) + 's'
    });
  });
});

//motion
-(function($, window, undefined){
	if('undefined' === typeof window.run){
		var run = window.run = {};
	}

	$(document).ready(function(){
		Util.LoadMotion();
	});

	var Util = run.Util = {
		LoadMotion : function(){
			var $motion = $('.motion');
			var windowT;
			if($motion.length){
				$motion.each(function(){
					var $this = $(this);
					var thisF = false;
					var thisT = $(this).offset().top;
					var thisH = $(this).height() / 10;
					var thisP = thisT + thisH;

					$(window).bind('load scroll', function(){
						if(!thisF){
							windowT = $(window).scrollTop() + $(window).height();
							if(windowT > thisP){
								$this.addClass('move');
								thisF = true;
							}
						}
					});
				});
			}
		}
	}
})(jQuery, window);

/*mobile a*/
$('a').on('touchmove touchend', function(e) {
  if((this).attr("class") != 'example-image-link'){
  // || (this).attr("class") != 'example-image-link' 추가하기 위한 조건

  // if touchmove>touchend, set the data() for this element to true. then leave touchmove & let touchend fail(data=true) redirection
  if (e.type == 'touchmove') {
      $.data(this, "touchmove_cancel_redirection", true );
      return;
  }

  // if it's a simple touchend, data() for this element doesn't exist.
  if (e.type == 'touchend' && !$.data(this, "touchmove_cancel_redirection")) {
      var el = $(this);
      var link = el.attr('href');
      window.location = link;
  }

  // if touchmove>touchend, to be redirected on a future simple touchend for this element
  $.data(this, "touchmove_cancel_redirection", false );
 }
});