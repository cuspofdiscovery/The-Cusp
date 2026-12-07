
document.addEventListener("DOMContentLoaded", function () {

    const routeInfo = {
        clipperton: {
            title: "Clipperton Island",
            image: "images/clipperton-aerial.jpg",
            description: "Our final destination! Discover this remote Pacific atoll and its fascinating wildlife and natural environment."
        },

        mexico: {
            title: "Mexico",
            image: "images/mexico.jpg",
            description: "The journey's Pacific departure point. From Mexico, the route continues towards Clipperton Island."
        },

        ireland: {
            title: "Ireland",
            image: "images/ireland.jpg",
            description: "The starting point of our journey. Follow the route from Ireland across the Atlantic towards Mexico."
        },

        asia: {
            title: "Southeast Asia",
            image: "images/southeast-asia.jpg",
            description: "An additional point of interest on our world map, highlighting another fascinating region."
        }
    };

    const map = document.querySelector(".route-map-image");
    const markers = document.querySelectorAll(".route-marker");

    if (!map) return;

    // Create the popup
    const popup = document.createElement("div");
    popup.className = "route-map-popup";
    popup.hidden = true;

    popup.innerHTML = `
        <div class="route-popup-header">
            <h3></h3>
            <button class="route-popup-close" aria-label="Close">&times;</button>
        </div>

        <div class="route-popup-body">
            <img class="route-popup-image" src="" alt="">
            <p></p>
        </div>
    `;

    map.appendChild(popup);

    // Open popup when a marker is clicked
    markers.forEach(function (marker) {

        marker.addEventListener("click", function () {

            const info = routeInfo[marker.dataset.location];

            if (!info) return;

            popup.querySelector("h3").textContent = info.title;
            popup.querySelector("p").textContent = info.description;

            const image = popup.querySelector(".route-popup-image");
            image.src = info.image;
            image.alt = info.title;

            popup.hidden = false;

         // Position popup within the map image
const popupWidth = popup.offsetWidth;
const popupHeight = popup.offsetHeight;

const mapWidth = map.clientWidth;
const mapHeight = map.clientHeight;

const markerX = marker.offsetLeft + marker.offsetWidth / 2;
const markerY = marker.offsetTop + marker.offsetHeight / 2;

const safeX = Math.max(
    popupWidth / 2 + 10,
    Math.min(markerX, mapWidth - popupWidth / 2 - 10)
);

const safeY = Math.max(
    10,
    Math.min(
        markerY - popupHeight - 20,
        mapHeight - popupHeight - 10
    )
);

popup.style.left = safeX + "px";
popup.style.top = safeY + "px";
popup.style.transform = "translateX(-50%)";
        });

    });

    // Close popup
    popup.querySelector(".route-popup-close").addEventListener("click", function () {
        popup.hidden = true;
    });

});
