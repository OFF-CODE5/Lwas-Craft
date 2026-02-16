// ============================================
// PRODUCT DATA - ORGANIZED BY CATEGORY
// ============================================
const productCategories = [
  {
    id: 1,
    category: "Hats",
    mainImage: "images/logo/hatLogo.jpg",
    description: "Warmth and stylish handcrafted hats",
    products: [
      { id: 101, name: "Classic Beanie", price: 200, image: "images/logo/hatLogo.jpg" },
      { id: 102, name: "Winter Bobble Hat", price: 250, image: "images/logo/hatLogo.jpg" },
      { id: 103, name: "Slouchy Hat", price: 220, image: "images/logo/hatLogo.jpg" },
      { id: 104, name: "Bucket Hat", price: 280, image: "images/logo/hatLogo.jpg" },
      { id: 105, name: "Beret Style", price: 240, image: "images/logo/hatLogo.jpg" },
      { id: 106, name: "Ear Flap Hat", price: 300, image: "images/logo/hatLogo.jpg" }
    ]
  },
  {
    id: 2,
    category: "Cardigans",
    mainImage: "images/logo/cardiganLogo.jpg",
    description: "Unique and cozy handmade cardigans",
    products: [
      { id: 201, name: "Chunky Cardigan", price: 650, image: "images/logo/cardiganLogo.jpg" },
      { id: 202, name: "Long Sleeve Cardigan", price: 600, image: "images/logo/cardiganLogo.jpg" },
      { id: 203, name: "Cropped Cardigan", price: 550, image: "images/logo/cardiganLogo.jpg" },
      { id: 204, name: "Oversized Cardigan", price: 700, image: "images/logo/cardiganLogo.jpg" },
      { id: 205, name: "Button-Up Cardigan", price: 580, image: "images/logo/cardiganLogo.jpg" },
      { id: 206, name: "Belted Cardigan", price: 680, image: "images/logo/cardiganLogo.jpg" }
    ]
  },
  {
    id: 3,
    category: "Crop Tops",
    mainImage: "images/logo/cropTopLogo.jpg",
    description: "Trendy and breathable designs",
    products: [
      { id: 301, name: "Halter Crop Top", price: 350, image: "images/logo/cropTopLogo.jpg" },
      { id: 302, name: "Off-Shoulder Top", price: 380, image: "images/logo/cropTopLogo.jpg" },
      { id: 303, name: "Tank Crop Top", price: 320, image: "images/logo/cropTopLogo.jpg" },
      { id: 304, name: "Long Sleeve Crop", price: 400, image: "images/logo/cropTopLogo.jpg" },
      { id: 305, name: "Tie-Front Crop Top", price: 360, image: "images/logo/cropTopLogo.jpg" },
      { id: 306, name: "V-Neck Crop Top", price: 340, image: "images/logo/cropTopLogo.jpg" }
    ]
  },
  {
    id: 4,
    category: "Bags",
    mainImage: "images/logo/hatLogo.jpg",
    description: "Durable and stylish crochet bags",
    products: [
      { id: 401, name: "Tote Bag", price: 400, image: "images/logo/hatLogo.jpg" },
      { id: 402, name: "Crossbody Bag", price: 450, image: "images/logo/hatLogo.jpg" },
      { id: 403, name: "Beach Bag", price: 380, image: "images/logo/hatLogo.jpg" },
      { id: 404, name: "Bucket Bag", price: 420, image: "images/logo/hatLogo.jpg" },
      { id: 405, name: "Mini Shoulder Bag", price: 350, image: "images/logo/hatLogo.jpg" },
      { id: 406, name: "Backpack", price: 550, image: "images/logo/hatLogo.jpg" }
    ]
  },
  {
    id: 5,
    category: "Skirts",
    mainImage: "images/logo/Lwa'sCraft.png",
    description: "Elegant and comfortable crochet skirts",
    products: [
      { id: 501, name: "Midi Skirt", price: 450, image: "images/logo/Lwa'sCraft.png" },
      { id: 502, name: "Mini Skirt", price: 380, image: "images/logo/Lwa'sCraft.png" },
      { id: 503, name: "Maxi Skirt", price: 520, image: "images/logo/Lwa'sCraft.png" },
      { id: 504, name: "A-Line Skirt", price: 420, image: "images/logo/Lwa'sCraft.png" },
      { id: 505, name: "Wrap Skirt", price: 460, image: "images/logo/Lwa'sCraft.png" },
      { id: 506, name: "Tiered Skirt", price: 490, image: "images/logo/Lwa'sCraft.png" }
    ]
  },
  {
    id: 6,
    category: "Dresses",
    mainImage: "images/logo/homePageLogo.jpg",
    description: "Stunning handcrafted crochet dresses",
    products: [
      { id: 601, name: "Summer Dress", price: 650, image: "images/logo/homePageLogo.jpg" },
      { id: 602, name: "Beach Cover-Up Dress", price: 580, image: "images/logo/homePageLogo.jpg" },
      { id: 603, name: "Maxi Dress", price: 750, image: "images/logo/homePageLogo.jpg" },
      { id: 604, name: "Mini Dress", price: 600, image: "images/logo/homePageLogo.jpg" },
      { id: 605, name: "Halter Dress", price: 680, image: "images/logo/homePageLogo.jpg" },
      { id: 606, name: "Off-Shoulder Dress", price: 720, image: "images/logo/homePageLogo.jpg" }
    ]
  }
];

// ============================================
// SHOPPING CART STATE
// ============================================
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// ============================================
// STRIPE CONFIGURATION
// ============================================
// Replace with your actual Stripe publishable key
const STRIPE_PUBLISHABLE_KEY = 'pk_test_51234567890abcdefghijklmnopqrstuvwxyz'; // YOU NEED TO REPLACE THIS
let stripe;
let cardElement;

// Initialize Stripe (only if key is valid)
if (STRIPE_PUBLISHABLE_KEY && STRIPE_PUBLISHABLE_KEY.startsWith('pk_')) {
  try {
    stripe = Stripe(STRIPE_PUBLISHABLE_KEY);
    const elements = stripe.elements();
    
    // Create card element with custom styling
    cardElement = elements.create('card', {
      style: {
        base: {
          fontSize: '16px',
          color: '#32325d',
          fontFamily: '"Segoe UI", sans-serif',
          '::placeholder': {
            color: '#aab7c4'
          },
          padding: '12px'
        },
        invalid: {
          color: '#fa755a',
          iconColor: '#fa755a'
        }
      }
    });
  } catch (error) {
    console.error('Stripe initialization error:', error);
  }
}

// ============================================
// DOM ELEMENTS
// ============================================
const cartIcon = document.getElementById('cartIcon');
const cartSidebar = document.getElementById('cartSidebar');
const cartClose = document.getElementById('cartClose');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const continueShopping = document.getElementById('continueShopping');
const checkoutModal = document.getElementById('checkoutModal');
const checkoutClose = document.getElementById('checkoutClose');
const placeOrderBtn = document.getElementById('placeOrderBtn');
const successModal = document.getElementById('successModal');
const successBtn = document.getElementById('successBtn');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

// ============================================
// RENDER PRODUCT CATEGORIES
// ============================================
function renderProducts() {
  const cardSection = document.querySelector('.card-section');
  cardSection.innerHTML = productCategories.map(category => `
    <div class="card expandable-card" data-category-id="${category.id}">
      <img src="${category.mainImage}" alt="${category.category}" />
      <div class="card-content">
        <h3>${category.category}</h3>
        <p>${category.description}</p>
        <button class="view-products-btn" onclick="toggleCategory(${category.id})">
          <i class="fas fa-eye"></i>
          View Products
        </button>
      </div>
      
      <!-- Expanded content with sub-products -->
      <div class="expanded-content">
        <h4>Choose Your ${category.category}</h4>
        <div class="products-grid">
          ${category.products.map(product => `
            <div class="sub-product-card">
              <img src="${product.image}" alt="${product.name}" />
              <div class="sub-product-info">
                <h5>${product.name}</h5>
                <div class="sub-product-price">R ${product.price.toFixed(2)}</div>
                <button class="add-to-cart-btn-small" onclick="addToCart(${product.id})">
                  <i class="fas fa-cart-plus"></i> Add to Cart
                </button>
              </div>
            </div>
          `).join('')}
        </div>
        <button class="close-expanded-btn" onclick="toggleCategory(${category.id})">
          <i class="fas fa-times"></i> Close
        </button>
      </div>
    </div>
  `).join('');
}

// ============================================
// TOGGLE CATEGORY EXPANSION
// ============================================
function toggleCategory(categoryId) {
  const card = document.querySelector(`[data-category-id="${categoryId}"]`);
  const allCards = document.querySelectorAll('.expandable-card');
  
  // Close all other cards
  allCards.forEach(c => {
    if (c !== card) {
      c.classList.remove('active');
    }
  });
  
  // Toggle current card
  card.classList.toggle('active');
  
  // Scroll to card if opening
  if (card.classList.contains('active')) {
    setTimeout(() => {
      card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  }
}

// ============================================
// ADD TO CART
// ============================================
function addToCart(productId) {
  // Find the product in all categories
  let product = null;
  let categoryName = '';
  
  for (const category of productCategories) {
    const found = category.products.find(p => p.id === productId);
    if (found) {
      product = { ...found, category: category.category };
      categoryName = category.category;
      break;
    }
  }
  
  if (!product) return;
  
  const existingItem = cart.find(item => item.id === productId);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }
  
  saveCart();
  updateCart();
  showNotification(`${product.name} added to cart!`);
}

// ============================================
// UPDATE CART DISPLAY
// ============================================
function updateCart() {
  updateCartCount();
  renderCartItems();
  updateCartTotal();
}

function updateCartCount() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;
  cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
}

function renderCartItems() {
  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        <i class="fas fa-shopping-cart"></i>
        <p>Your cart is empty</p>
        <p style="font-size: 0.9rem; color: #999;">Add some beautiful crochet items!</p>
      </div>
    `;
    return;
  }
  
  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" class="cart-item-image" />
      <div class="cart-item-details">
        <div class="cart-item-title">${item.name}</div>
        <div class="cart-item-category">${item.category || 'Product'}</div>
        <div class="cart-item-price">R ${item.price.toFixed(2)}</div>
        <div class="cart-item-quantity">
          <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">
            <i class="fas fa-minus"></i>
          </button>
          <span class="qty-display">${item.quantity}</span>
          <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">
            <i class="fas fa-plus"></i>
          </button>
        </div>
      </div>
      <button class="remove-item" onclick="removeFromCart(${item.id})">
        <i class="fas fa-trash"></i>
      </button>
    </div>
  `).join('');
}

function updateCartTotal() {
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  cartTotal.textContent = `R ${total.toFixed(2)}`;
  
  // Also update checkout total if modal is open
  const checkoutTotal = document.getElementById('checkoutTotal');
  if (checkoutTotal) {
    checkoutTotal.textContent = `R ${total.toFixed(2)}`;
  }
}

// ============================================
// CART OPERATIONS
// ============================================
function updateQuantity(productId, change) {
  const item = cart.find(item => item.id === productId);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      saveCart();
      updateCart();
    }
  }
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCart();
  showNotification('Item removed from cart');
}

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function clearCart() {
  cart = [];
  saveCart();
  updateCart();
}

// ============================================
// NOTIFICATION SYSTEM
// ============================================
function showNotification(message) {
  // Remove existing notification if any
  const existing = document.querySelector('.notification');
  if (existing) existing.remove();
  
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.innerHTML = `
    <i class="fas fa-check-circle"></i>
    <span>${message}</span>
  `;
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: #22c55e;
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 8px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    z-index: 5000;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    animation: slideIn 0.3s ease;
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// ============================================
// MODAL CONTROLS
// ============================================
cartIcon.addEventListener('click', () => {
  cartSidebar.classList.add('active');
});

cartClose.addEventListener('click', () => {
  cartSidebar.classList.remove('active');
});

continueShopping.addEventListener('click', () => {
  cartSidebar.classList.remove('active');
});

checkoutBtn.addEventListener('click', () => {
  if (cart.length === 0) {
    showNotification('Your cart is empty!');
    return;
  }
  
  cartSidebar.classList.remove('active');
  openCheckoutModal();
});

checkoutClose.addEventListener('click', () => {
  checkoutModal.classList.remove('active');
});

successBtn.addEventListener('click', () => {
  successModal.classList.remove('active');
  clearCart();
  window.location.href = '#home';
});

// ============================================
// CHECKOUT MODAL
// ============================================
function openCheckoutModal() {
  checkoutModal.classList.add('active');
  renderCheckoutItems();
  updateCartTotal();
  
  // Mount Stripe card element if available
  if (cardElement && document.getElementById('card-element')) {
    cardElement.mount('#card-element');
  }
  
  setupPaymentMethodToggle();
}

function renderCheckoutItems() {
  const checkoutItems = document.getElementById('checkoutItems');
  checkoutItems.innerHTML = cart.map(item => `
    <div class="checkout-item">
      <span>${item.name} x ${item.quantity}</span>
      <span>R ${(item.price * item.quantity).toFixed(2)}</span>
    </div>
  `).join('');
}

function setupPaymentMethodToggle() {
  const paymentRadios = document.querySelectorAll('input[name="payment"]');
  const cardSection = document.getElementById('cardElementSection');
  const paypalSection = document.getElementById('paypalButtonSection');
  
  paymentRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
      const value = e.target.value;
      
      if (cardSection) cardSection.style.display = value === 'card' ? 'block' : 'none';
      if (paypalSection) paypalSection.style.display = value === 'paypal' ? 'block' : 'none';
    });
  });
}

// ============================================
// PLACE ORDER
// ============================================
placeOrderBtn.addEventListener('click', async () => {
  const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
  
  // Validate shipping form
  const shippingForm = document.getElementById('shippingForm');
  if (!shippingForm.checkValidity()) {
    shippingForm.reportValidity();
    return;
  }
  
  // Get shipping data
  const shippingData = {
    fullName: document.getElementById('fullName').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('phone').value,
    address: document.getElementById('address').value,
    city: document.getElementById('city').value,
    postalCode: document.getElementById('postalCode').value,
    province: document.getElementById('province').value
  };
  
  placeOrderBtn.disabled = true;
  placeOrderBtn.textContent = 'Processing...';
  
  try {
    if (paymentMethod === 'card') {
      await processStripePayment(shippingData);
    } else if (paymentMethod === 'paypal') {
      await processPayPalPayment(shippingData);
    } else if (paymentMethod === 'whatsapp') {
      processWhatsAppOrder(shippingData);
    }
  } catch (error) {
    console.error('Payment error:', error);
    showNotification('Payment failed. Please try again.');
    placeOrderBtn.disabled = false;
    placeOrderBtn.textContent = 'Place Order';
  }
});

// ============================================
// STRIPE PAYMENT PROCESSING
// ============================================
async function processStripePayment(shippingData) {
  if (!stripe || !cardElement) {
    alert('Stripe is not properly configured. Please contact support or use WhatsApp order.');
    placeOrderBtn.disabled = false;
    placeOrderBtn.textContent = 'Place Order';
    return;
  }
  
  try {
    // Create payment method
    const { paymentMethod, error } = await stripe.createPaymentMethod({
      type: 'card',
      card: cardElement,
      billing_details: {
        name: shippingData.fullName,
        email: shippingData.email,
        phone: shippingData.phone,
        address: {
          line1: shippingData.address,
          city: shippingData.city,
          postal_code: shippingData.postalCode,
          state: shippingData.province,
          country: 'ZA'
        }
      }
    });
    
    if (error) {
      document.getElementById('card-errors').textContent = error.message;
      placeOrderBtn.disabled = false;
      placeOrderBtn.textContent = 'Place Order';
      return;
    }
    
    // In production, you would send paymentMethod.id to your server
    // to create a PaymentIntent and complete the payment
    
    // For demo purposes, we'll simulate success
    setTimeout(() => {
      completeOrder(shippingData, 'stripe');
    }, 2000);
    
  } catch (error) {
    console.error('Stripe error:', error);
    document.getElementById('card-errors').textContent = 'Payment processing failed.';
    placeOrderBtn.disabled = false;
    placeOrderBtn.textContent = 'Place Order';
  }
}

// ============================================
// PAYPAL PAYMENT PROCESSING
// ============================================
async function processPayPalPayment(shippingData) {
  // In production, integrate PayPal SDK
  // For demo, simulate success
  setTimeout(() => {
    completeOrder(shippingData, 'paypal');
  }, 2000);
}

// ============================================
// WHATSAPP ORDER
// ============================================
function processWhatsAppOrder(shippingData) {
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  let message = `*New Order from Lwa's Craft Website*\n\n`;
  message += `*Customer Details:*\n`;
  message += `Name: ${shippingData.fullName}\n`;
  message += `Email: ${shippingData.email}\n`;
  message += `Phone: ${shippingData.phone}\n\n`;
  message += `*Shipping Address:*\n`;
  message += `${shippingData.address}\n`;
  message += `${shippingData.city}, ${shippingData.postalCode}\n`;
  message += `${shippingData.province}\n\n`;
  message += `*Order Items:*\n`;
  
  cart.forEach(item => {
    message += `• ${item.name} x ${item.quantity} - R ${(item.price * item.quantity).toFixed(2)}\n`;
  });
  
  message += `\n*Total: R ${total.toFixed(2)}*\n\n`;
  message += `Payment Method: Cash/EFT on Delivery`;
  
  const phone = "27712345678"; // Replace with actual business WhatsApp number
  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  
  window.open(whatsappUrl, '_blank');
  
  // Show success after short delay
  setTimeout(() => {
    completeOrder(shippingData, 'whatsapp');
  }, 1000);
}

// ============================================
// COMPLETE ORDER
// ============================================
function completeOrder(shippingData, paymentMethod) {
  // In production, send order to your backend/database
  console.log('Order completed:', {
    cart,
    shippingData,
    paymentMethod,
    total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  });
  
  // Close checkout modal
  checkoutModal.classList.remove('active');
  
  // Show success modal
  successModal.classList.add('active');
  
  // Reset button
  placeOrderBtn.disabled = false;
  placeOrderBtn.textContent = 'Place Order';
  
  // Send confirmation email (in production)
  // sendOrderConfirmationEmail(shippingData, cart);
}

// ============================================
// CONTACT FORM
// ============================================
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showNotification('Thank you for your message! We\'ll get back to you soon.');
    contactForm.reset();
  });
}

// ============================================
// HAMBURGER MENU
// ============================================
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
  
  // Close menu when clicking on a link
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
}

// ============================================
// SMOOTH SCROLLING
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ============================================
// INITIALIZE APP
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCart();
  initScrollAnimations();
  initNavbarScroll();
});

// ============================================
// SCROLL ANIMATIONS
// ============================================
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  // Observe all sections
  document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
  });

  // Observe all cards
  document.querySelectorAll('.card').forEach(card => {
    observer.observe(card);
  });
}

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  });
}

// ============================================
// PARALLAX EFFECT FOR HERO IMAGE
// ============================================
window.addEventListener('scroll', () => {
  const heroImage = document.querySelector('.hero-image img');
  if (heroImage) {
    const scrolled = window.pageYOffset;
    const parallax = scrolled * 0.3;
    heroImage.style.transform = `translateY(${parallax}px) scale(1.1)`;
  }
});
