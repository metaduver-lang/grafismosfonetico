document.addEventListener('DOMContentLoaded', function () {
    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            // Close others if you want only one open at a time (optional)
            // faqItems.forEach(i => {
            //     if (i !== item) i.classList.remove('active');
            // });

            item.classList.toggle('active');
        });
    });

    // Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Countdown Timer Logic
    function startTimer(duration, display) {
        let timer = duration, minutes, seconds;
        let interval = setInterval(function () {
            minutes = parseInt(timer / 60, 10);
            seconds = parseInt(timer % 60, 10);

            minutes = minutes < 10 ? "0" + minutes : minutes;
            seconds = seconds < 10 ? "0" + seconds : seconds;

            display.textContent = minutes + ":" + seconds;

            if (--timer < 0) {
                // If you want it to restart or stop
                // timer = duration; // restart
                clearInterval(interval);
                display.textContent = "00:00";
            }
        }, 1000);
    }

    const timerDisplay = document.querySelector('#timer');
    if (timerDisplay) {
        const fifteenMinutes = 60 * 15;
        startTimer(fifteenMinutes, timerDisplay);
    }

    // Carousel Logic
    const track = document.querySelector('.carousel-track');
    if (track) {
        const slides = Array.from(track.children);
        const nextButton = document.querySelector('.carousel-button.next');
        const prevButton = document.querySelector('.carousel-button.prev');
        const dotsNav = document.querySelector('.carousel-nav');

        // Create dots
        slides.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.classList.add('carousel-dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                moveToSlide(index);
            });
            dotsNav.appendChild(dot);
        });

        const dots = Array.from(dotsNav.children);
        let currentSlideIndex = 0;

        function updateDots(index) {
            dots.forEach(dot => dot.classList.remove('active'));
            dots[index].classList.add('active');
        }

        function moveToSlide(index) {
            if (index < 0) index = slides.length - 1;
            if (index >= slides.length) index = 0;

            track.style.transform = 'translateX(-' + (index * 100) + '%)';
            currentSlideIndex = index;
            updateDots(index);
        }

        nextButton.addEventListener('click', () => {
            moveToSlide(currentSlideIndex + 1);
            resetAutoPlay();
        });

        prevButton.addEventListener('click', () => {
            moveToSlide(currentSlideIndex - 1);
            resetAutoPlay();
        });

        // Auto Play
        let autoPlayInterval = setInterval(() => {
            moveToSlide(currentSlideIndex + 1);
        }, 5000); // Change slide every 5 seconds

        function resetAutoPlay() {
            clearInterval(autoPlayInterval);
            autoPlayInterval = setInterval(() => {
                moveToSlide(currentSlideIndex + 1);
            }, 5000);
        }
    }
});
