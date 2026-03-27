
// RUN AFTER PAGE LOAD
document.addEventListener("DOMContentLoaded", function(){

/* =========================
   CART + WISHLIST STORAGE
========================= */

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

let cartCount = document.getElementById("cart-count");
let wishlistCount = document.getElementById("wishlist-count");

if(cartCount){
cartCount.innerText = cart.length;
}

if(wishlistCount){
wishlistCount.innerText = wishlist.length;
}


/* =========================
   ADD TO CART
========================= */

document.querySelectorAll(".cart-btn").forEach(function(button){

button.addEventListener("click", function(){

let product = this.parentElement;

let name = product.querySelector("h3").innerText;
let price = product.querySelector("p").innerText;

cart.push({name,price});

localStorage.setItem("wishlistCount", wishlistItems.length);


if(cartCount){
cartCount.innerText = cart.length;
}

alert("Added to Cart 🛒");

});

});


/* =========================
   ADD TO WISHLIST
========================= */

document.querySelectorAll(".wishlist-btn").forEach(function(button){

button.addEventListener("click", function(){

let product = this.parentElement;

let name = product.querySelector("h3").innerText;
let price = product.querySelector("p").innerText;

wishlist.push({name,price});

localStorage.setItem("wishlistCount", wishlistItems.length);


if(wishlistCount){
wishlistCount.innerText = wishlist.length;
}

alert("Added to Wishlist ❤️");

});

});


/* =========================
   SORT PRODUCTS BY PRICE
========================= */

let sortSelect = document.getElementById("sortPrice");

if(sortSelect){

sortSelect.addEventListener("change", function(){

let products = Array.from(document.querySelectorAll(".product-card"));

let container = document.querySelector(".product-grid");

products.sort(function(a,b){

let priceA = parseInt(a.querySelector("p").innerText.replace("₹",""));
let priceB = parseInt(b.querySelector("p").innerText.replace("₹",""));

if(sortSelect.value === "low"){
return priceA - priceB;
}

if(sortSelect.value === "high"){
return priceB - priceA;
}

});

container.innerHTML = "";

products.forEach(function(product){
container.appendChild(product);
});

});

}


/* =========================
   CHATBOT
========================= */

let chatBtn = document.getElementById("chatbot-btn");
let chatBox = document.getElementById("chatbot-box");
let closeChat = document.getElementById("close-chat");
let chatInput = document.getElementById("chatbot-input");
let chatMessages = document.getElementById("chatbot-messages");

if(chatBtn){

chatBtn.onclick = function(){
chatBox.style.display="block";
};

closeChat.onclick = function(){
chatBox.style.display="none";
};

chatInput.addEventListener("keypress", function(e){

if(e.key==="Enter" && chatInput.value!==""){

let userText = chatInput.value.toLowerCase();

chatMessages.innerHTML += `<div class="user-msg">${chatInput.value}</div>`;

let reply="Sorry I didn't understand. Try asking about wedding, party or festival fashion.";

if(userText.includes("hi") || userText.includes("hello")){
reply="Hello 👋 Welcome to FashionFiesta!";
}

else if(userText.includes("delivery") || userText.includes("order")){
reply="📦 Delivery takes around 3–5 days.";
}

else if(userText.includes("size")){
reply="📏 Size Guide: Women S/M/L, Men M/L/XL.";
}

else if(userText.includes("wedding")){
reply="💍 Wedding suggestion: Women wear saree/lehenga, Men wear suit/kurta.";
}

else if(userText.includes("party")){
reply="🎉 Party suggestion: Women stylish dress, Men blazer + jeans.";
}

else if(userText.includes("festival")){
reply="🌸 Festival suggestion: Traditional ethnic clothes.";
}

setTimeout(function(){

chatMessages.innerHTML += `<div class="bot-msg">${reply}</div>`;

chatMessages.scrollTop = chatMessages.scrollHeight;

},500);

chatInput.value="";

}

});

}

});


/* =========================
   SEARCH PRODUCTS
========================= */

function searchProducts(){

let input = document.getElementById("searchInput").value.toLowerCase();

let products = document.querySelectorAll(".product-card");

products.forEach(function(product){

let name = product.querySelector("h3").innerText.toLowerCase();

if(name.includes(input)){
product.style.display="block";
}
else{
product.style.display="none";
}

});

}


/* =========================
   FILTER PRODUCTS
========================= */

function filterProducts(category){

let products = document.querySelectorAll(".product-card");

products.forEach(function(product){

if(category==="all"){
product.style.display="block";
}
else if(product.dataset.category===category){
product.style.display="block";
}
else{
product.style.display="none";
}

});

}


/* =========================
   SURPRISE PRODUCT
========================= */

function surpriseProduct(){

let products = document.querySelectorAll(".product-card");

let random = Math.floor(Math.random()*products.length);

products.forEach(p=>p.style.display="none");

products[random].style.display="block";

}


/* =========================
   STAR RATING
========================= */

function rate(star,rating){

let stars = star.parentElement.children;

for(let i=0;i<stars.length;i++){

stars[i].classList.remove("active");

if(i<rating){
stars[i].classList.add("active");
}

}

}
document.addEventListener("DOMContentLoaded", function(){

// count products
let totalProducts = document.querySelectorAll(".product-card").length;
localStorage.setItem("totalProducts", totalProducts);

if(productBox){
productBox.innerText = products;
}

// cart count
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartBox = document.getElementById("cartItems");

if(cartBox){
cartBox.innerText = cart.length;
}
// cart count
let whislists= JSON.parse(localStorage.getItem("wishlists")) || [];
let whishlistBox = document.getElementById("whishlists");

if(whishlsitBox){
wishlistBox.innerText = cart.length;
}

// visit counter
let visits = localStorage.getItem("visits") || 0;
visits++;
localStorage.setItem("visits", visits);

let visitBox = document.getElementById("visitCount");

if(visitBox){
visitBox.innerText = visits;
}

});
// SALES REPORT CHART

let products = localStorage.getItem("productCount") || 0;
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];



let ctx = document.getElementById("salesChart").getContext("2d");

let salesChart = new Chart(ctx, {
type: "bar",
data: {
labels: ["Products", "Cart", "Wishlist"],
datasets: [{
label: "Count",
data: [
localStorage.getItem("productCount") || 0,
localStorage.getItem("cartCount") || 0,
localStorage.getItem("wishlistCount") || 0
]
}]
},
options: {
responsive: true
}
});