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




let cart = JSON.parse(localStorage.getItem("cuspCart")) || [];

function addToCart(name, price, image) {

    const item = cart.find(product => product.name === name);

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            image: image || "images/boobies_shirt.jpg",
            quantity: 1
        });
    }

    updateCart();
}

function removeFromCart(name) {

    cart = cart.filter(product => product.name !== name);

    updateCart();
}

function changeQuantity(name, amount) {

    const item = cart.find(product => product.name === name);

    if (item) {

        item.quantity += amount;

        if (item.quantity <= 0) {
            removeFromCart(name);
            return;
        }
    }

    updateCart();
}

function updateCart() {

    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");
    const cartCount = document.getElementById("cart-count");
    const cartQuantity = document.getElementById("cart-quantity");

    localStorage.setItem("cuspCart", JSON.stringify(cart));

    if (!cartItems || !cartTotal || !cartCount) return;

    cartItems.innerHTML = "";

    let total = 0;
    let quantity = 0;

    cart.forEach(product => {

        const subtotal = product.price * product.quantity;

        total += subtotal;
        quantity += product.quantity;

        const li = document.createElement("li");

        li.className = "cart-item";

        li.innerHTML = `

            <img src="${product.image || 'images/boobies_shirt.jpg'}"
                 alt="${product.name}">

            <div class="cart-details">

                <h5>${product.name}</h5>

                <p>Price: $${product.price.toFixed(2)}</p>

                <div class="cart-controls">

                    <button type="button"
                            onclick="changeQuantity('${product.name}', -1)">
                        -
                    </button>

                    <span>${product.quantity}</span>

                    <button type="button"
                            onclick="changeQuantity('${product.name}', 1)">
                        +
                    </button>

                </div>

                <p>
                    <strong>
                        Subtotal: $${subtotal.toFixed(2)}
                    </strong>
                </p>

                <button type="button"
                        onclick="removeFromCart('${product.name}')">
                    Remove
                </button>

            </div>

        `;

        cartItems.appendChild(li);

    });

    cartTotal.textContent = total.toFixed(2);

    cartCount.textContent = quantity;

    if (cartQuantity) {
        cartQuantity.textContent = quantity;
    }

    if (cart.length === 0) {

        cartItems.innerHTML =
            "<li>Your shopping basket is empty.</li>";

    }
}

document.addEventListener("DOMContentLoaded", updateCart);

const filterButtons = document.querySelectorAll("#merch-filters [data-filter]");
const productColumns = document.querySelectorAll(
    ".merchandise-section .row > [data-category]"
);

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        const selectedCategory = button.dataset.filter;

        productColumns.forEach(column => {
            const shouldShow = selectedCategory === "all" ||
                column.dataset.category === selectedCategory;

            column.classList.toggle("d-none", !shouldShow);
        });

        filterButtons.forEach(filterButton => {
            const isSelected = filterButton === button;

            filterButton.classList.toggle("active", isSelected);
            filterButton.setAttribute("aria-pressed", String(isSelected));
        });
    });
});