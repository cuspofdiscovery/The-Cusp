document.addEventListener("DOMContentLoaded", function () {
    const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]');

    popoverTriggerList.forEach(function (element) {
        new bootstrap.Popover(element, {
            html: true,
            trigger: "click",
            placement: "auto",
            container: "body",
            content: function () {
                const wrapper = document.createElement("div");

                const img = document.createElement("img");
                img.src = element.getAttribute("data-img");
                img.alt = element.getAttribute("data-bs-title") || "";
                img.className = "img-fluid rounded mb-2";

                const p = document.createElement("p");
                p.className = "mb-0";
                p.textContent = element.getAttribute("data-bs-content");

                wrapper.append(img, p);
                return wrapper;
            }
        });
    });
});