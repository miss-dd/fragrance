function toggleMenu(){
var menu = document.getElementById('nav-links');
menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
}

let cart = [];

function addToCart(item){
cart.push(item);
document.getElementById('cart').innerHTML =
"Cart:<br>" + cart.join('<br>');
}