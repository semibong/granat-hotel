$(document).ready(function() {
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

    if ($('.rooms__filter').length) {
        $('.rooms__filter__item').each((i, e) => {
            $(e).on('click', function() {
                if ($(this).hasClass('active')) {
                    return;
                }

                $('.rooms__item').removeClass('active');

                const id = $(this).data('id');

                if (id === 'all') {
                    $('.rooms__item').addClass('active');
                } else {
                    $(`.rooms__item[data-id=${id}]`).addClass('active');
                }

                $('.rooms__filter__item').removeClass('active');
                $(this).addClass('active');
            });
        });
    }
});