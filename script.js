const selectedProducts = [];

const buttons = document.querySelectorAll('.add-to-bundle-btn');
const fill = document.querySelector('.progress-fill');
const count = document.querySelector('.progress-count');
const itemList = document.querySelector('.bundle-items');
const discountText = document.querySelector('#bundle-discount');
const totalText = document.querySelector('#bundle-total');
const submitBtn = document.querySelector('.cta-button');

let numberOfItem = 0;

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const card = button.closest('.product-card');
    const id = card.dataset.id;
    const title = card.dataset.title;
    const price = Number(card.dataset.price);
    const index = selectedProducts.findIndex((p) => p.id === id);
    let button1 = document.getElementById('btn-text');

    if (index === -1) {
      selectedProducts.push({ id, title, price });
      button.classList.add('active');
      button.textContent = 'Added to Bundle ✓';
      numberOfItem++;
    } else {
      selectedProducts.splice(index, 1);
      button.classList.remove('active');
      button.textContent = 'Add to Bundle +';
      numberOfItem--;
    }
    button1.textContent = `Add ${numberOfItem} Items to Proceed`;
    updateBundleView();
  });
});

function updateBundleView() {
  count.textContent = `${selectedProducts.length}/3 selected`;
  fill.style.width = `${Math.min(selectedProducts.length / 3, 1) * 100}%`;

  itemList.innerHTML = '';
  selectedProducts.forEach((item) => {
    const div = document.createElement('div');
    div.className = 'bundle-item';
    div.innerHTML = `
      
        
          <img src="assets/product-${item.id}.jpg" alt="${item.title}" />
      
        
          <div style="width: 100%;margin-bottom: 8px;">
          <div>
            <p style="margin-bottom: 4px;">${item.title}</p>
            <p style="margin-bottom: 4px;">$${item.price.toFixed(2)}</p>
          </div>
        <div style="display: flex; justify-content:space-between">
          <div style=" background: #F5F5F5;display:flex;width: 50%; padding: 2px; border: 1px solid black; align-items: center; gap: 8px;justify-content: center;">
            <button style="border: none">−</button>
            <span>1</span>
            <button style="border: none">+</button>
          </div>
        <div style="align-items: center;justify-content: center;"><img src="assets/Vector.png" style="width: 12px;height: 13px"/></div>
      </div>
      
      </div>
        
      
      
    `;
    itemList.appendChild(div);
  });

  let subtotal = selectedProducts.reduce((sum, item) => sum + item.price, 0);
  let discount = selectedProducts.length >= 3 ? subtotal * 0.3 : 0;
  let total = subtotal - discount;

  discountText.textContent = `-$${discount.toFixed(2)} (${
    selectedProducts.length >= 3 ? '30%' : '0%'
  })`;
  totalText.textContent = `$${total.toFixed(2)}`;
  // submitBtn.disabled = selectedProducts.length < 3;
}

// let addedCart = false;

submitBtn.addEventListener('click', () => {
  alert(`Bundle of ${selectedProducts.length} items added to cart!`);
  // addedCart = !addedCart;
  let button3 = document.getElementById('btn-text');
  button3.textContent = 'Added to Cart ✓';
  let span = document.getElementById('btn-icon');
  span.style.display = 'none';
  // button3.style.backgroundColor = 'black';
  // button3.style.color = 'white';
});
