$(document).ready(function() {
    // Quantity Increment
    $('#plus').click(function() {
        let val = parseInt($('#qty').val());
        $('#qty').val(val + 1);
    });

    // Quantity Decrement
    $('#minus').click(function() {
        let val = parseInt($('#qty').val());
        if (val > 1) {
            $('#qty').val(val - 1);
        }
    });

    // Simple Gallery Switcher
    $('.thumb_grid img').click(function() {
        let newSrc = $(this).attr('src');
        $('.main_img img').attr('src', newSrc);
    });
    $('.video_testimonial_slider').slick({
    slidesToShow: 3.8, 
    slidesToScroll: 1,
    infinite: false,
    dots: true,
    appendDots: '.slider_dots',
    prevArrow: '.prev_arrow',
    nextArrow: '.next_arrow',
    responsive: [
        {
            breakpoint: 1024,
            settings: {
                slidesToShow: 2.5
            }
        },
        {
            breakpoint: 768,
            settings: {
                slidesToShow: 1.2
            }
        }
    ]
});
});