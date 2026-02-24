// jquery-click-scroll FIXED SAFE VERSION

var sectionArray = [1, 2, 3, 4, 5, 6];

$.each(sectionArray, function(index, value){

    $(document).scroll(function(){

        var section = $('#section_' + value);

        // 🔥 IMPORTANT SAFE CHECK
        if(section.length){

            var offsetSection = section.offset().top - 90;
            var docScroll = $(document).scrollTop();
            var docScroll1 = docScroll + 1;

            if (docScroll1 >= offsetSection){

                $('.navbar-nav .nav-item .nav-link')
                    .removeClass('active')
                    .addClass('inactive');

                $('.navbar-nav .nav-item .nav-link')
                    .eq(index)
                    .addClass('active')
                    .removeClass('inactive');
            }
        }

    });

    $('.click-scroll').eq(index).click(function(e){

        var section = $('#section_' + value);

        // 🔥 SAFE CHECK
        if(section.length){
            var offsetClick = section.offset().top - 90;

            e.preventDefault();

            $('html, body').animate({
                scrollTop: offsetClick
            }, 300);
        }

    });

});

$(document).ready(function(){
    $('.navbar-nav .nav-item .nav-link')
        .addClass('inactive')
        .eq(0)
        .addClass('active')
        .removeClass('inactive');
});
