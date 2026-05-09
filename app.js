let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(name, price){

  cart.push({
    name,
    price
  });

  localStorage.setItem('cart', JSON.stringify(cart));

  alert(name + ' Added To Cart');
}

function displayCart(){

  const cartItems = document.getElementById('cart-items');

   const totalPrice = document.getElementById('total-price');

  if(!cartItems) return;

  cartItems.innerHTML = '';

  let total = 0;

  cart.forEach((item,index)=>{

    total += item.price;

    cartItems.innerHTML += `
      <div class="cart-item">
        <h3>${item.name}</h3>
        <p>$${item.price}</p>
         <button onclick="removeItem(${index})">
          Remove
        </button>
      </div>
    `;

  });
   totalPrice.innerHTML = `Total: $${total}`;
}

function removeItem(index){

  cart.splice(index,1);

  localStorage.setItem('cart', JSON.stringify(cart));

  displayCart();
}

displayCart();