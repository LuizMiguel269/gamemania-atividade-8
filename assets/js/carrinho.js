function loadCart() {
    return JSON.parse(localStorage.getItem("cart") || "[]");
}


function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}


function updateQuantity(index, change) {
    let cart = loadCart();
    cart[index].quantity += change;

    if (cart[index].quantity < 1) cart[index].quantity = 1;

    saveCart(cart);
    renderCart();
}


function removeItem(index) {
    let cart = loadCart();
    cart.splice(index, 1);
    saveCart(cart);
    renderCart();
}


function renderCart() {
    const cart = loadCart();
    const list = document.getElementById("cartItems");
    const empty = document.getElementById("emptyCartMessage");
    const finalizarBtn = document.getElementById("finalizarCompraBtn");

    list.innerHTML = "";

    if (cart.length === 0) {
        empty.style.display = "block";
        finalizarBtn.style.display = "none";
        return;
    } else {
        empty.style.display = "none";
        finalizarBtn.style.display = "block";
    }

    let subtotal = 0;

    cart.forEach((item, index) => {
        let precoNumero = parseFloat(item.price.replace(",", "."));
        let itemTotal = precoNumero * item.quantity;
        subtotal += itemTotal;

        list.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                
                <div class="cart-info">
                    <p class="cart-name">${item.name}</p>
                    <p class="cart-price">R$ ${item.price}</p>

                    <div class="quantity-area">
                        <button onclick="updateQuantity(${index}, -1)">-</button>
                        <input type="text" value="${item.quantity}" readonly>
                        <button onclick="updateQuantity(${index}, +1)">+</button>
                    </div>
                </div>

                <span class="remove-btn" onclick="removeItem(${index})">X</span>
            </div>
        `;
    });

    list.innerHTML += `
        <div class="cart-subtotal">
            Subtotal: R$ ${subtotal.toFixed(2).replace(".", ",")}
        </div>
    `;
}


document.getElementById("finalizarCompraBtn").addEventListener("click", () => {
    let cart = loadCart();

    if (cart.length === 0) return;

    document.getElementById("compraFeitaMsg").style.display = "block";


    localStorage.removeItem("cart");

    renderCart();
});


renderCart();
