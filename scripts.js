let cart = [];
const cartItems = document.querySelector('.cart-items');
const totalPriceElement = document.getElementById('total-price');
const checkoutBtn = document.getElementById('checkout-btn');
const orderModal = document.querySelector('.modal');
const closeModal = document.querySelector('.close');
const successMessage = document.querySelector('.success-message');

document.addEventListener('DOMContentLoaded', () => {
    loadCartFromStorage();
    renderCart();
    
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.getAttribute('data-id'));
            const productName = e.target.getAttribute('data-name');
            const productPrice = parseInt(e.target.getAttribute('data-price'));
            addToCart(productId, productName, productPrice);
            });
    });

    checkoutBtn.addEventListener('click', openOrderModal);
    closeModal.addEventListener('click', closeOrderModal);
    orderModal.addEventListener('submit', submitOrder);
});

function addToCart(productId, productName, productPrice){
    const existingItem = cart.find(item => item.id ===productId);
    
    if (existingItem) {
        existingItem.quantity+=1;
    } else {
        cart.push({
            id: productId,
            name: productName,
            price: productPrice,
            quantity: 1
             });
    }
    saveCartToStorage();
    renderCart();
}

function loadCartFromStorage(){
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}
function saveCartToStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function renderCart(){
    cartItems.innerHTML = '';
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Корзина пуста</p>';
        totalPriceElement.textContent = '0';
        return;
    }
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>${item.price} руб. * ${item.quantity} = ${item.price * item.quantity} руб.</p>
            </div>
            <div class = "cart-item-controls">
                <button class = "quantity-btn minus" data-id="${item.id}">-</button>
                <span class = "quantity">${item.quantity}</span>
                <button class = "quantity-btn plus" data-id="${item.id}">+</button>
                <button class = "remove-btn" data-id="${item.id}">Удалить</button>
            </div> `;
        cartItems.appendChild(cartItem);
    });
    
    document.querySelectorAll('.quantity-btn.minus').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.getAttribute('data-id'));
            updateQuantity(productId, -1);
        });
    });
    
    document.querySelectorAll('.quantity-btn.plus').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.getAttribute('data-id'));
            updateQuantity(productId, 1);
            });
    });
    document.querySelectorAll('.remove-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.getAttribute('data-id'));
            removeFromCart(productId);
        
        });
    });
    updateTotalPrice();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);


    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } 
        else {
            saveCartToStorage();
            renderCart();
            }
    }
}
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    renderCart();

}   

function updateTotalPrice(){
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalPriceElement.textContent = total;
    }
function openOrderModal(){
    if (cart.length === 0) {
        alert('Корзина пуста!');
        return;
    }
    orderModal.style.display = 'block';
}
function closeOrderModal() {
    orderModal.style.display = 'none';
}

function submitOrder(e) {
    e.preventDefault();
    closeOrderModal();
    successMessage.style.display = 'block';
    cart = [];
    saveCartToStorage();
    renderCart();
    
    setTimeout(() => {
        successMessage.style.display = 'none';
    }, 3000);
}