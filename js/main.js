// 逃離塔科夫 AI 修改版：武器篩選、捲動淡入、回到頂部
(function () {
    "use strict";

    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 武器分類篩選
    var filterButtons = document.querySelectorAll(".weapon-filter");
    var weaponItems = document.querySelectorAll(".weapon-item");
    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            var filter = button.getAttribute("data-filter");
            filterButtons.forEach(function (b) {
                b.classList.toggle("active", b === button);
            });
            weaponItems.forEach(function (item) {
                var show = filter === "all" || item.getAttribute("data-category") === filter;
                item.classList.toggle("d-none", !show);
            });
        });
    });

    // 捲動淡入（尊重 prefers-reduced-motion；無 IntersectionObserver 時直接顯示）
    var revealTargets = document.querySelectorAll(
        ".content-panel, .feature-card, .edition-card, .guide-step"
    );
    if (reduceMotion || !("IntersectionObserver" in window)) {
        revealTargets.forEach(function (el) {
            el.classList.add("revealed");
        });
    } else {
        document.documentElement.classList.add("js-reveal");
        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("revealed");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08 }
        );
        revealTargets.forEach(function (el) {
            el.classList.add("reveal");
            observer.observe(el);
        });
    }

    // 回到頂部
    var backToTop = document.getElementById("backToTop");
    if (backToTop) {
        window.addEventListener(
            "scroll",
            function () {
                backToTop.classList.toggle("visible", window.scrollY > 400);
            },
            { passive: true }
        );
        backToTop.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
        });
    }
})();
