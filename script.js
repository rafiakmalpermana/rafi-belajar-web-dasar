// DATA PRODUK
const products = [
    { id: 1, nama: "Kaos Polos", harga: 50000, img: "Kaos Polos.jpg" },
    { id: 2, nama: "Sepatu Sneakers", harga: 150000, img: "Sepatu Sneakers.jpg" },
    { id: 3, nama: "Tas Ransel", harga: 170000, img: "Tas Ransel.jpg" },
    { id: 4, nama: "Topi Keren", harga: 40000, img: "Topi.jpg" }
];

let cart = [];

// TAMPILKAN PRODUK
const productList = document.getElementById("product-list");

products.forEach(p => {
    const div = document.createElement("div");
    div.classList.add("product");

    div.innerHTML = `
        <img src="${p.img}">
        <h3>${p.nama}</h3>
        <p>Rp ${p.harga}</p>
        <button onclick="addToCart(${p.id})">Tambah</button>
    `;

    productList.appendChild(div);
});

// TAMBAH KE KERANJANG
function addToCart(id) {
    const produk = products.find(p => p.id === id);
    cart.push(produk);
    updateCart();
}

// UPDATE CART
function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const totalEl = document.getElementById("total");
    const count = document.getElementById("cart-count");

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.nama} - Rp ${item.harga}`;
        cartItems.appendChild(li);
        total += item.harga;
    });

    totalEl.textContent = total;
    count.textContent = cart.length;
}

// CHECKOUT
document.getElementById("checkout").addEventListener("click", () => {
    if(cart.length === 0){
        alert("Keranjang kosong!");
        return;
    }

    alert("Checkout berhasil!");
    cart = [];
    updateCart();
});