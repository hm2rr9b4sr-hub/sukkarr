let currentLang = "en";

let cart = [];

let products = [

{
name:"🍓 Strawberry Gummies",
price:8,
category:"Candy",
image:"images/gummies.jpg"
},

{
name:"🍭 Candy Mix",
price:10,
category:"Candy",
image:"images/candy.jpg"
},

{
name:"🍫 Chocolate Box",
price:15,
category:"Chocolate",
image:"images/chocolate.jpg"
},

{
name:"🎁 Gift Box",
price:25,
category:"Gift",
image:"images/gift.jpg"
}

];

const texts = {

en:{
title:"🍬 Sukkar",
subtitle:"Sweet moments, unforgettable flavor.",
cart:"Cart",
yourCart:"Your Cart",
add:"Add to Cart",
checkout:"Checkout 🍬",
total:"Total",
empty:"Your cart is empty 🍬"
},

ar:{
title:"🍬 سُكّر",
subtitle:"لحظات حلوة بطعم لا ينسى",
cart:"السلة",
yourCart:"سلتك",
add:"أضف للسلة",
checkout:"إتمام الطلب 🍬",
total:"المجموع",
empty:"السلة فارغة 🍬"
}

};

function showToast(msg){

let toast =
document.getElementById("toast");

toast.textContent = msg;
toast.style.display = "block";

setTimeout(()=>{
toast.style.display = "none";
},1500);

}

function renderProducts(list=products){

let container =
document.getElementById("products");

container.innerHTML="";

list.forEach(product=>{

let card =
document.createElement("div");

card.className="card";

card.innerHTML=`
<img src="${product.image}">

<h3>${product.name}</h3>

<p>$${product.price}</p>

<button onclick="
addToCart(
'${product.name}',
${product.price}
)">
${texts[currentLang].add}
</button>

<br><br>

<button onclick="
deleteProduct(${products.indexOf(product)})
">
🗑 Delete
</button>
`;

container.appendChild(card);

});

}

function addToCart(name,price){

let item =
cart.find(p=>p.name===name);

if(item){

item.quantity++;

}else{

cart.push({
name,
price,
quantity:1
});

}

updateCart();

showToast("Added 🍬");

}

function changeQty(index,amount){

cart[index].quantity += amount;

if(cart[index].quantity<=0){

cart.splice(index,1);

}

updateCart();

}

function getTotal(){

return cart.reduce(
(sum,item)=>
sum+(item.price*item.quantity),
0
);

}

function updateCart(){

document
.getElementById("cartCount")
.textContent=cart.length;

let list =
document.getElementById("cartItems");

list.innerHTML="";

cart.forEach((item,index)=>{

let li =
document.createElement("li");

li.innerHTML=`
${item.name}

<button onclick="changeQty(${index},-1)">-</button>

x${item.quantity}

<button onclick="changeQty(${index},1)">+</button>

$${item.price*item.quantity}
`;

list.appendChild(li);

});

document
.getElementById("totalBox")
.innerHTML = cart.length
? `
<h4>
${texts[currentLang].total}
: $${getTotal()}
</h4>

<button onclick="checkout()">
${texts[currentLang].checkout}
</button>
`
: texts[currentLang].empty;

}

function checkout(){

if(cart.length===0){

showToast(
texts[currentLang].empty
);

return;

}

let message =
"🍬 New Order From Sukkar\n\n";

cart.forEach(item=>{

message +=
`${item.name}
x${item.quantity}
- $${item.price*item.quantity}\n`;

});

message +=
`\nTotal: $${getTotal()}`;

window.open(
`https://wa.me/967711720386?text=${encodeURIComponent(message)}`,
"_blank"
);

}

function searchProducts(){

let value =
document
.getElementById("searchBox")
.value
.toLowerCase();

let filtered =
products.filter(product=>
product.name
.toLowerCase()
.includes(value)
);

renderProducts(filtered);

}

function filterProducts(category){

if(category==="all"){

renderProducts();

return;

}

renderProducts(
products.filter(
p=>p.category===category
)
);

}

function setLang(lang){

currentLang=lang;

document
.getElementById("title")
.textContent=
texts[lang].title;

document
.getElementById("subtitle")
.textContent=
texts[lang].subtitle;

document
.getElementById("cartText")
.textContent=
texts[lang].cart;

document
.getElementById("yourCart")
.textContent=
texts[lang].yourCart;
function addProduct(){

let name =
document
.getElementById("newName")
.value;

let price =
Number(
document
.getElementById("newPrice")
.value
);

let category =
document
.getElementById("newCategory")
.value;

let image =
document
.getElementById("newImage")
.value;

if(
!name ||
!price ||
!category ||
!image
){
showToast("Fill all fields");
return;
}

products.push({

name:name,
price:price,
category:category,
image:image

});

renderProducts();

showToast("Product Added 🍬");

document.getElementById("newName").value="";
document.getElementById("newPrice").value="";
document.getElementById("newCategory").value="";
document.getElementById("newImage").value="";

}
renderProducts();

updateCart();

}

renderProducts();
updateCart();

function deleteProduct(index){

products.splice(index,1);

localStorage.setItem(
"products",
JSON.stringify(products)
);

renderProducts();

showToast("Deleted 🍬");

}

function editProduct(){

let index =
Number(
document.getElementById("productIndex").value
);

if(index < 0 || index >= products.length){

showToast("Wrong Number");

return;

}

products[index].name =
document.getElementById("newName").value;

products[index].price =
Number(
document.getElementById("newPrice").value
);

products[index].category =
document.getElementById("newCategory").value;

products[index].image =
document.getElementById("newImage").value;

localStorage.setItem(
"products",
JSON.stringify(products)
);

renderProducts();

showToast("Updated 🍬");

}
function editProduct(){

let index =
Number(
document.getElementById("productIndex").value
);

if(index < 0 || index >= products.length){

showToast("Wrong Number");

return;

}

products[index].name =
document.getElementById("newName").value;

products[index].price =
Number(
document.getElementById("newPrice").value
);

products[index].category =
document.getElementById("newCategory").value;

products[index].image =
document.getElementById("newImage").value;

localStorage.setItem(
"products",
JSON.stringify(products)
);

renderProducts();

showToast("Updated 🍬");

}