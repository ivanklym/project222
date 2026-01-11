// ================= ГАЛЕРЕЯ + КОЛІР =================
const mainImage = document.querySelector('.main-image img');
const colorCards = document.querySelectorAll('.card-color');

// фото для кольорів (приклад)
const colorImages = [
  'images/iphone1 (3).png', // Natural
  'images/iphone1 (1).png', // Black
  'images/iphone1 (2).png', // White
  'images/iphone1 (4).png', // Blue
  'images/iphone1 (5).png', // Gold
  'images/iphone1 (3).png'
];

colorCards.forEach((card, index) => {
  card.addEventListener('click', () => {
    colorCards.forEach(c => c.classList.remove('active'));
    card.classList.add('active');

    // міняємо фото
    mainImage.src = colorImages[index];
  });
});


// ================= ПАМʼЯТЬ + ЦІНА =================
const memoryBtns = document.querySelectorAll('.memory-btn .btn');
const priceText = document.querySelector('.price-btn p');

// ціни для памʼяті
const prices = {
  '128 GB': '52 999 ₴',
  '256 GB': '56 999 ₴',
  '512 GB': '60 999 ₴'
};

memoryBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    memoryBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const memory = btn.innerText;
    priceText.innerText = prices[memory];
  });
});


// ================= КОШИК =================
const addToCartBtn = document.querySelector('.btn2');

addToCartBtn.addEventListener('click', () => {
  const product = {
    name: 'iPhone 15 Pro Max',
    memory: document.querySelector('.memory-btn .active')?.innerText || '512 GB',
    color: document.querySelector('.card-color.active') ? 'Обраний' : 'Не обрано',
    price: priceText.innerText
  };

  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.push(product);
  localStorage.setItem('cart', JSON.stringify(cart));

  alert('Товар додано у кошик 🛒');
});
