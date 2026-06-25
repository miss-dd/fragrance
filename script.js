function toggleMenu(){
 const menu = document.getElementById('nav-links');
 menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
}

let cart = [];
function addToCart(item){
 cart.push(item);
 document.getElementById('cart').innerHTML = "<b>Cart:</b><br>" + cart.join('<br>');
}
