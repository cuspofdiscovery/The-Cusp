document.addEventListener("DOMContentLoaded", function () {
    const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]');

    popoverTriggerList.forEach(function (popoverTriggerEl) {
        new bootstrap.Popover(popoverTriggerEl, {
            html: true,
            content: function () {
                const wrapper = document.createElement('div');

                const img = document.createElement('img');
                img.src = popoverTriggerEl.getAttribute('data-img');
                img.alt = popoverTriggerEl.getAttribute('data-bs-title') || '';
                img.className = 'img-fluid rounded mb-2';

                const p = document.createElement('p');
                p.className = 'mb-0';
                p.textContent = popoverTriggerEl.getAttribute('data-bs-content');

                wrapper.append(img, p);
                return wrapper;
            }
        });
    });
});

// 3D Interactive Travel Globe
document.addEventListener("DOMContentLoaded", function () {

    const globeElement = document.getElementById("routeGlobe");

    if (!globeElement || typeof Globe === "undefined") {
        return;
    }

    const globe = Globe()(globeElement)
        .width(globeElement.clientWidth)
        .height(globeElement.clientHeight)

        // Earth appearance
        .globeImageUrl(
            "https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
        )

        // Starry background
        .backgroundImageUrl(
            "https://unpkg.com/three-globe/example/img/night-sky.png"
        )

        // Location markers
        .pointsData([
            {
                name: "Ireland",
                lat: 53.3498,
                lng: -6.2603,
                color: "#2ee6c5",
                description: "Our imagined expedition begins in Ireland."
            },
            {
                name: "Mexico",
                lat: 16.8531,
                lng: -99.8237,
                color: "#ffc107",
                description: "A geographical reference near Clipperton Island."
            },
            {
                name: "Clipperton Island",
                lat: 10.2833,
                lng: -109.2167,
                color: "#ff7b54",
                description: "Our remote destination in the Pacific Ocean!"
            }
        ])

        .pointLat("lat")
        .pointLng("lng")
        .pointColor("color")
        .pointRadius(0.7)
        .pointAltitude(0.02)
        .pointLabel("name")

        // Dotted route
        .arcsData([
            {
                startLat: 53.3498,
                startLng: -6.2603,
                endLat: 16.8531,
                endLng: -99.8237
            },
            {
                startLat: 16.8531,
                startLng: -99.8237,
                endLat: 10.2833,
                endLng: -109.2167
            }
        ])
        .arcColor(() => "#2ee6c5")
        .arcDashLength(0.5)
        .arcDashGap(0.25)
        .arcDashAnimateTime(2500)
        .arcStroke(0.7)

        // Clickable locations
        .onPointClick(point => {
            document.getElementById("globeInfo").innerHTML =
                "<strong>" + point.name + "</strong><br>" +
                point.description;
        });

    // Start with Ireland facing forward
    globe.pointOfView({
        lat: 35,
        lng: -35,
        altitude: 2.2
    });

    // Slowly rotate the Earth
    globe.controls().autoRotate = true;
    globe.controls().autoRotateSpeed = 0.4;

    // Resize the globe with the page
    window.addEventListener("resize", function () {
        globe
            .width(globeElement.clientWidth)
            .height(globeElement.clientHeight);
    });

});