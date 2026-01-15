// Ждём загрузки DOM
document.addEventListener("DOMContentLoaded", function() {

    // ===== Отмечаем мечты галочкой при клике =====
    const dreams = document.querySelectorAll(".dreams-list li");

    dreams.forEach(dream => {
        dream.addEventListener("click", () => {
            dream.classList.toggle("done");
        });
    });

    // ===== Плавное появление блоков при скролле =====
    const faders = document.querySelectorAll("section, .event-block, .timeline li, .dreams-list li");

    const appearOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("appear");
            appearOnScroll.unobserve(entry.target);
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

});
