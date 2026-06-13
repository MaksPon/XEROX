        document.addEventListener('DOMContentLoaded', function() {
            const rangeInput = document.getElementById('pages-range');
            const pagesValue = document.getElementById('pages-value');
            const economyValue = document.getElementById('economy-value');
            const recClass = document.getElementById('recommended-class');
            const radioTypes = document.querySelectorAll('input[name="print-type"]');

            function calculate() {
                const pages = parseInt(rangeInput.value);
                pagesValue.textContent = pages.toLocaleString('ru-RU');

                // Ищем выбранный тип печати
                let printType = 'mono';
                radioTypes.forEach(radio => {
                    if (radio.checked) printType = radio.value;
                });

                // Логика подбора класса устройства
                if (pages < 3000) {
                    recClass.textContent = "Xerox Phaser / B-серия (Для дома и малого офиса)";
                } else if (pages >= 3000 && pages < 12000) {
                    recClass.textContent = "Xerox VersaLink (Для среднего офиса)";
                } else {
                    recClass.textContent = "Xerox AltaLink (Для крупных корпораций)";
                }

                // Логика расчета экономии (условный алгоритм для курсовой)
                let costPerPage = printType === 'mono' ? 0.4 : 1.5; // экономия на одной странице в рублях
                let annualEconomy = pages * costPerPage * 12;

                economyValue.textContent = Math.round(annualEconomy).toLocaleString('ru-RU');
            }

            // Слушаем изменения ползунка и радиокнопок
            rangeInput.addEventListener('input', calculate);
            radioTypes.forEach(radio => {
                radio.addEventListener('change', calculate);
            });

            // Первый расчет при загрузке страницы
            calculate();
        });