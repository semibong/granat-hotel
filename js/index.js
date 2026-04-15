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

    $('.burger__close, .burger .menu a').on('click', function () {
        $('.burger').removeClass('burger-opened');
        $('body').removeClass('noscroll');
        window.scroll(0, scrollTop);
    });

    var fpLocaleRu = {
        weekdays: {
            shorthand: ['Вс','Пн','Вт','Ср','Чт','Пт','Сб'],
            longhand: ['Воскресенье','Понедельник','Вторник','Среда','Четверг','Пятница','Суббота']
        },
        months: {
            longhand: ['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'],
            shorthand: ['Янв','Фев','Мар','Апр','Май','Июн','Июл','Авг','Сен','Окт','Ноя','Дек']
        },
        firstDay: 1
    };

    var fpConfig = {
        locale: fpLocaleRu,
        altInput: true,
        altFormat: 'j F',
        dateFormat: 'Y-m-d',
        altInputClass: 'flatpickr-alt-input',
        disableMobile: true,
        minDate: 'today',
        onReady: function(selectedDates, dateStr, instance) {
            instance.altInput.placeholder = 'Выберите дату';
        }
    };

    flatpickr('#date-1', fpConfig);
    flatpickr('#date-2', fpConfig);

    $('#guests').select2({
        minimumResultsForSearch: Infinity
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