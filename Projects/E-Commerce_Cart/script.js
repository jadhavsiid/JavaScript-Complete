document.addEventListener('DOMContentLoaded',()=>{

    const products = [
        {id: 1, name:"Product-1", price: 30.99},
        {id: 2, name:"Product-2", price: 99.99},
        {id: 3, name:"Product-3", price: 29.99},
    ]

    const cart = []

    const productList = document.querySelector('#product-list')

    const cartItems = document.querySelector('#cart-items')

    const emptyCartMsg = document.querySelector('#empty-cart')

    const cartTotalMsg = document.querySelector('#cart-total')

    const totalPrice = document.querySelector('#total-price')

    const checkoutBtn = document.querySelector('#checkout-btn')


    products.forEach((product)=>{
        const productDiv = document.createElement('div')

        productDiv.classList.add('product')

        productDiv.innerHTML = `
        <span>${product.name} - $${product.price.toFixed(2)}</span>

        <button data-id="${product.id}"> Add to Cart </button>
        `;

        productList.appendChild(productDiv)
    })

    // Functionality to Add to Cart Button

    productList.addEventListener('click',(e)=>{
        if(e.target.tagName === 'BUTTON'){
            console.log('Clicked');
        }
    })

})