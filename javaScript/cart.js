const cartItemsContainer =
document.getElementById("cart-items");

const cartTotal =
document.getElementById("cart-total");

const prices = {

    "Classmate Notebook":149,

    "Classmate Practical File":199,

    "Post-it Sticky Notes":99,

    "Faber-Castell Highlighter":249,

    "Casio Calculator":899,

    "Logitech Mouse":599,

    "SanDisk Pendrive":499,

    "Portronics Laptop Stand":799,

    "Wildcraft Backpack":999,

    "Milton Water Bottle":299,

    "Desk Organizer":399,

    "LED Study Lamp":699

};

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

let total = 0;

cart.forEach(function(product,index){

    total += prices[product];

    cartItemsContainer.innerHTML += `

        <div class="cart-item">

            <div>

                <h3>${product}</h3>

                <p>₹${prices[product]}</p>

            </div>

            <button
            class="remove-btn"
            onclick="removeItem(${index})">

                Remove

            </button>

        </div>

    `;

});

cartTotal.textContent =
"Total: ₹" + total;

function removeItem(index){

    cart.splice(index,1);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    location.reload();

}