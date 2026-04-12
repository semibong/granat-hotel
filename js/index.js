AOS.init({
    duration: 500,
    easing: 'ease-out-cubic',
    once: true,
    offset: 80
});

$(document).ready(function() {
    let scrollTop = 0;
    window.addEventListener('scroll', function () {
        if (!$('body').hasClass('noscroll')) {
            scrollTop = window.scrollY;
        }
    });

    $('.header__burger-btn').on('click', function () {
        const burger = $('.burger');
        const body = $('body');
        
        burger.toggleClass('burger-opened');

        if (burger.hasClass('burger-opened')) {
            body.addClass('noscroll');
            body.css('top', `-${scrollTop}px`);
        } else {
            body.removeClass('noscroll');
            window.scroll(0, scrollTop);
        }
    });

    $('.burger__close').on('click', function () {
        $('.burger').removeClass('burger-opened');
        $('body').removeClass('noscroll');
        window.scroll(0, scrollTop);
    });

    const MONTHS = ['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];

    document.querySelectorAll('.hero__form__input_date input[type="date"]').forEach(function(input) {
        var display = input.closest('.hero__form__input_date').querySelector('.date-display');
        input.addEventListener('change', function() {
            if (input.value) {
                var parts = input.value.split('-');
                var day = parseInt(parts[2]);
                var month = parseInt(parts[1]);
                display.textContent = day + ' ' + MONTHS[month - 1];
            }
        });
    });

    if ($('.rooms__slider').length) {
        const roomsSlider = new Swiper('.rooms__slider', {
            speed: 800,
            slidesPerView: 1.2,
            spaceBetween: 15,
            centeredSlides: true,
            observer: true,
            observeParents: true,
            watchOverflow: true,
            pagination: {
                el: '.rooms__slider .slider-progressbar',
                type: 'progressbar'
            },
            breakpoints: {
                993: {
                    slidesPerView: 3,
                    spaceBetween: 62,
                    centeredSlides: false,
                },
                769: {
                    slidesPerView: 2,
                    spaceBetween: 15,
                    centeredSlides: false,
                }
            }
        });

        if ($('.rooms__filter').length) {
            $('.rooms__filter__item').on('click', function() {
                if ($(this).hasClass('active')) return;

                const id = $(this).data('id');

                $('.rooms__filter__item').removeClass('active');
                $(this).addClass('active');

                $('.rooms__slider .swiper-slide').each(function() {
                    const slideId = $(this).data('id');
                    const show = id === 'all' || String(slideId) === String(id);

                    $(this).toggleClass('is-hidden', !show);
                });

                roomsSlider.update();
                roomsSlider.slideTo(0, 0);
            });
        }
    }
});