const products = [
    {
        id:1,
        name:"Classmate Notebook",
        price:149,
        category:"study"
    },

    {
        id:2,
        name:"Classmate Practical File",
        price:199,
        category:"study"
    },

    {
        id:3,
        name:"Post-it Sticky Notes",
        price:99,
        category:"study"
    },

    {
        id:4,
        name:"Faber-Castell Highlighter",
        price:249,
        category:"study"
    },

    {
        id:5,
        name:"Casio Calculator",
        price:899,
        category:"tech"
    },

    {
        id:6,
        name:"Logitech Mouse",
        price:599,
        category:"tech"
    },

    {
        id:7,
        name:"SanDisk Pendrive",
        price:499,
        category:"tech"
    },

    {
        id:8,
        name:"Portronics Laptop Stand",
        price:799,
        category:"tech"
    },

    {
        id:9,
        name:"Wildcraft Backpack",
        price:999,
        category:"campus"
    },

    {
        id:10,
        name:"Milton Water Bottle",
        price:299,
        category:"campus"
    },

    {
        id:11,
        name:"Desk Organizer",
        price:399,
        category:"campus"
    },

    {
        id:12,
        name:"LED Study Lamp",
        price:699,
        category:"campus"
    }
];


const searchInput = document.getElementById("search-input");

const productCards = document.querySelectorAll(".product-card");

searchInput.addEventListener("keyup",function() {

    let value = searchInput.value.toLowerCase();

    productCards.forEach(function(card) {

        let productName = card
            .querySelector("h3")
            .textContent
            .toLowerCase();

        if(productName.includes(value)){
            card.style.display = "block";
        }
        else{
            card.style.display = "none";
        }

    });

});

//all,study,tech,campus btn
const allBtn = document.getElementById("all-btn");
const studyBtn = document.getElementById("study-btn");
const techBtn = document.getElementById("tech-btn");
const campusBtn = document.getElementById("campus-btn");

function filterProducts(category){

    productCards.forEach(card => {

        if(
            category === "all" ||
            card.dataset.category === category
        ){
            card.style.display = "block";
        }

        else{
            card.style.display = "none";
        }

    });

}
allBtn.addEventListener("click", () => {
    filterProducts("all");
});

studyBtn.addEventListener("click", () => {
    filterProducts("study");
});

techBtn.addEventListener("click", () => {
    filterProducts("tech");
});

campusBtn.addEventListener("click", () => {
    filterProducts("campus");
});

let cart = JSON.parse(localStorage.getItem("cart")) || [];

//Add to cart
const addCartButtons =
document.querySelectorAll(".add-cart-btn");

addCartButtons.forEach(function(button){

    button.addEventListener("click", function(){

        let productName =
        button.dataset.name;

        cart.push(productName);

        localStorage.setItem("cart", JSON.stringify(cart));

        console.log(cart);

    });

});
