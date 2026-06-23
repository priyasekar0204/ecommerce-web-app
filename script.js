let cartCount = 0;

function addToCart() {
    cartCount++;

    document.getElementById("cartCount").innerText = cartCount;

    alert("🛒 Product added to cart successfully!");
}

function placeOrder() {

    if(cartCount === 0){
        alert("⚠️ Please add products to cart first.");
        return;
    }

    alert("✅ Order Placed Successfully!\n\nOrder ID: ORD" + Math.floor(Math.random()*100000));

    cartCount = 0;
    document.getElementById("cartCount").innerText = cartCount;
}

window.onload = () => {

    const adminCards = document.querySelectorAll(".admin-card");

    adminCards.forEach(card => {

        card.addEventListener("mouseenter", () => {
            card.style.transform = "scale(1.05)";
            card.style.transition = "0.3s";
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "scale(1)";
        });

    });

};