
(function () {
    const services = document.querySelector(".chaletsServices .services");
    if (!services) return;

    if (!services.dataset.originalHtml) {
        services.dataset.originalHtml = services.innerHTML;
    }

    const mql = window.matchMedia("(max-width: 730px)");

    function mergeBoxesBySelector(selector) {
        const boxes = Array.from(services.querySelectorAll(selector));
        for (let i = 0; i < boxes.length; i += 2) {
            const first = boxes[i];
            const second = boxes[i + 1];
            if (!first || !second) continue;
            const firstGroups = Array.from(first.querySelectorAll(".group"));
            const secondGroups = Array.from(second.querySelectorAll(".group"));
            const fallbackTarget = firstGroups[firstGroups.length - 1] || first;

            secondGroups.forEach((srcGroup, idx) => {
                const targetGroup = firstGroups[idx] || fallbackTarget;
                const cards = Array.from(
                    srcGroup.querySelectorAll(".service-card")
                );
                cards.forEach((card) => {
                    const clone = card.cloneNode(true);
                    targetGroup.appendChild(clone);
                });
            });

            second.dataset.mergedHidden = "true";
            second.style.display = "none";
            second.setAttribute("aria-hidden", "true");
        }
    }

    function applyMerge() {
        if (services.dataset.originalHtml)
            services.innerHTML = services.dataset.originalHtml;
        mergeBoxesBySelector(".OutBox:not(.Revers)");
        mergeBoxesBySelector(".OutBox.Revers");
    }

    function restoreOriginal() {
        if (!services.dataset.originalHtml) return;
        services.innerHTML = services.dataset.originalHtml;
    }

    function handleChange(e) {
        if (e.matches) applyMerge();
        else restoreOriginal();
    }

    if (mql.matches) applyMerge();
    if (typeof mql.addEventListener === "function") {
        mql.addEventListener("change", handleChange);
    } else if (typeof mql.addListener === "function") {
        mql.addListener(handleChange);
    }
})();
// ######################################################################
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            console.log(entry.target);
            entry.target.classList.add("showTheElements");
        } else {
            entry.target.classList.remove("showTheElements");
        }
    });
}, {});

const theElements = document.querySelectorAll("*");
theElements.forEach((el) => (el.style = "opacity: 0; transition: 1s;"));
theElements.forEach((el) => observer.observe(el));

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("bookingForm");
    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        if (!form.reportValidity()) {
            const result = document.getElementById("bookingResult");
            if (result)
                result.textContent =
                    "يرجى ملء جميع الحقول المطلوبة قبل الإرسال.";
            return;
        }

        const data = new FormData(form);
        const get = (k) => (data.get(k) ? data.get(k).toString().trim() : "");

        let msg = "نموذج طلب الحجز\n\n";
        msg += "الاسم الكامل: " + get("fullName") + "\n";
        msg += "رقم الهوية/الإقامة: " + get("idNumber") + "\n";
        msg += "رقم الجوال: " + get("mobile") + "\n";
        msg += "تاريخ الميلاد: " + get("dob") + "\n";
        msg += "الجنس: " + get("gender") + "\n";
        msg += "الجنسية: " + get("nationality") + "\n";
        msg += "عدد أفراد العائلة: " + get("familyCount") + "\n\n";

        msg += "تفاصيل الإقامة:\n";
        if (get("unitType")) msg += " - نوع الوحدة: " + get("unitType") + "\n";
        if (get("arrivalDate"))
            msg += " - تاريخ الوصول: " + get("arrivalDate") + "\n";
        if (get("nights")) msg += " - عدد الليالي: " + get("nights") + "\n";
        if (get("notes")) msg += " - ملاحظات: " + get("notes") + "\n";

        msg += "\n---\nتم إرسال الطلب عبر الموقع.";

        const numbers = ["966546190052", "966500000000"];

        numbers.forEach((num) => {
            const href =
                "https://wa.me/" + num + "?text=" + encodeURIComponent(msg);
            window.open(href, "_blank");
        });

        const result = document.getElementById("bookingResult");
        if (result)
            result.textContent = "تم فتح دردشة الواتساب لإرسال الطلب. شكراً.";

        form.reset();
    });
});
