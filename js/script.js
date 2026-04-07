
        function handleBooking(event) {
            let btn = event.target;
            let form = btn.closest('form');
            
            // 1. Перевіряємо, чи заповнені поля (щоб не відправляти порожню форму)
            if (!form.checkValidity()) {
                return; // Якщо поля порожні, браузер сам покаже стандартну підказку "Заповніть поле"
            }

            // 2. Зупиняємо стандартне перезавантаження сторінки
            event.preventDefault(); 
            
            // Зберігаємо початковий текст кнопки
            let originalText = btn.innerHTML;
            
            // 3. Вмикаємо ефект завантаження
            btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Відправляємо...';
            btn.classList.remove('btn-accent');
            btn.classList.add('btn-secondary'); // Робимо кнопку сірою
            btn.style.pointerEvents = 'none'; // Забороняємо клікати двічі
            
            // 4. Імітуємо затримку сервера (1.5 секунди)
            setTimeout(() => {
                // Показуємо успіх
                btn.innerHTML = '<i class="bi bi-check-circle-fill me-2"></i>Готово!';
                btn.classList.remove('btn-secondary');
                btn.classList.add('btn-success'); // Робимо кнопку зеленою
                
                // Очищаємо поля вводу
                form.reset();
                
                // 5. Повертаємо кнопку в початковий стан через 3 секунди
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.classList.remove('btn-success');
                    btn.classList.add('btn-accent'); // Повертаємо фірмовий червоний колір
                    btn.style.pointerEvents = 'auto'; // Знову дозволяємо клікати
                }, 3000);
                
            }, 1500);
        }

        let mybutton = document.getElementById("backToTop");

// Коли користувач прокручує сторінку
window.onscroll = function() {
    scrollFunction();
};

function scrollFunction() {
    // Якщо прокрутили більше 300px, показуємо кнопку
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        mybutton.style.display = "block";
    } else {
        mybutton.style.display = "none";
    }
}

// При натисканні повертаємось наверх
mybutton.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth" // Плавний скрол
    });
});