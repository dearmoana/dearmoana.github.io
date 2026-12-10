jQuery(document).ready(function($){
    if($(window).height() > 750 && $(window).width() > 1280) {
        $('.campaign-side').stickySidebar({
            topSpacing: 60,
            container: '.sticky-container',
            sidebarInner: '.campaign-side',
            callback: function() {
                console.log('Sticky sidebar fired!');
            }
        });
    }
});
