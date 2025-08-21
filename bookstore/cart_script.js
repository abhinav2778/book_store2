// cart_script.js
function updateCartIcon() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const itemCount = cart.reduce((total, item) => total + (item.quantity || 1), 0);
    const cartIcon = window.parent.document.getElementById('cart-item-count');

    if (cartIcon) {
        if (itemCount > 0) {
            cartIcon.textContent = itemCount;
            cartIcon.classList.remove('hidden');
        } else {
            cartIcon.classList.add('hidden');
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    updateCartIcon(); // Call on page load to set initial count

    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            const book = {
                id: button.dataset.id,
                title: button.dataset.title,
                author: button.dataset.author,
                price: parseFloat(button.dataset.price),
                image: button.dataset.image
            };

            let cart = JSON.parse(localStorage.getItem('cart')) || [];
            
            const existingBookIndex = cart.findIndex(item => item.id === book.id);
            if (existingBookIndex > -1) {
                cart[existingBookIndex].quantity = (cart[existingBookIndex].quantity || 1) + 1;
            } else {
                book.quantity = 1;
                cart.push(book);
            }
            
            localStorage.setItem('cart', JSON.stringify(cart));

            alert(`${book.title} has been added to your cart!`);
            updateCartIcon(); // Call after adding an item to update the count
        });
    });
});