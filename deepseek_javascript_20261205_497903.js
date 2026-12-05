// ============================================================
// 1. DATA & CONFIG
// ============================================================
const STORAGE_KEY = 'elRuedoOrders_v1';
const CART_STORAGE_KEY = 'elRuedoCart';
const MY_ORDER_KEY = 'elRuedoMyOrderId';

// Número de WhatsApp del restaurante (formato internacional, sin +)
const OWNER_WHATSAPP = '34632206075';

const EXTRA_PRICE = 0.50;
const DELIVERY_FEE = 1.00;
const MIN_ORDER_DELIVERY = 10.00;

// Auto-progresión del tracker (segundos) — demo sin panel de admin
const PROGRESS_PREPARING_AFTER = 15;
const PROGRESS_COMPLETED_AFTER = 45;

const AVAILABLE_EXTRAS = [
    { id: 'queso',     name: 'Queso',              icon: 'fa-cheese' },
    { id: 'bacon',     name: 'Bacon',              icon: 'fa-bacon' },
    { id: 'salsa',     name: 'Salsa especial',     icon: 'fa-bottle-droplet' },
    { id: 'jalapeno',  name: 'Jalapeños',          icon: 'fa-pepper-hot' },
    { id: 'cebolla',   name: 'Cebolla extra',      icon: 'fa-leaf' },
    { id: 'patatas',   name: 'Patatas extra',      icon: 'fa-french-fries' },
    { id: 'falafel',   name: 'Falafel extra',      icon: 'fa-cookie-bite' },
    { id: 'ternera',   name: 'Carne extra',        icon: 'fa-drumstick-bite' }
];

const TRACKER_STEPS = [
    { key: 'pending',   label: 'Pedido recibido', desc: 'El restaurante ha recibido tu pedido', icon: 'fa-receipt' },
    { key: 'preparing', label: 'En preparación',  desc: 'Estamos cocinando tu pedido',           icon: 'fa-fire' },
    { key: 'completed', label: 'Completado',      desc: '¡Tu pedido está listo!',                icon: 'fa-circle-check' }
];

const menuData = [
    { id: 1, name: "Margarita", desc: "Queso mozzarella, salsa de tomate", price: 7.00, category: "pizza", isPizza: true, image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?q=80&w=600&auto=format&fit=crop" },
    { id: 2, name: "Napolitana", desc: "Anchoas, salsa de tomate, cebolla, aceitunas negras, queso mozzarella", price: 7.00, category: "pizza", isPizza: true, image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?q=80&w=600&auto=format&fit=crop" },
    { id: 3, name: "Rústica", desc: "Queso, champiñones, cebolla, salsa de tomate y pimiento verde", price: 7.00, category: "pizza", isPizza: true, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop" },
    { id: 4, name: "Romana", desc: "Atún, pimiento verde, maíz y tomate", price: 7.00, category: "pizza", isPizza: true, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop" },
    { id: 5, name: "Vegetal", desc: "Queso, salsa de tomate, champiñones, tomate fresco, pimiento verde, olivas", price: 7.00, category: "pizza", isPizza: true, image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?q=80&w=600&auto=format&fit=crop" },
    { id: 6, name: "Siciliana", desc: "Queso, salsa de tomate, carne picada, pimiento verde, tomate fresco y orégano", price: 7.00, category: "pizza", isPizza: true, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop" },
    { id: 7, name: "Hawai", desc: "Pollo, salsa de tomate piña", price: 7.00, category: "pizza", isPizza: true, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop" },
    { id: 8, name: "Cuatro Quesos", desc: "Salsa de tomate, cuatro queso", price: 7.00, category: "pizza", isPizza: true, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop" },
    { id: 9, name: "Americana", desc: "Queso, salsa de tomate, carne picada, olivas y cebolla", price: 7.00, category: "pizza", isPizza: true, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop" },
    { id: 10, name: "Caprichosa", desc: "Atún, champiñones y carne mix", price: 7.00, category: "pizza", isPizza: true, image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?q=80&w=600&auto=format&fit=crop" },
    { id: 11, name: "Boloñesa", desc: "Queso, tomate fresco, salsa de tomate, carne picada y orégano", price: 7.00, category: "pizza", isPizza: true, image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?q=80&w=600&auto=format&fit=crop" },
    { id: 12, name: "Fajita", desc: "Pollo, pimiento verde, cebolla, queso y salsa de tomate", price: 7.00, category: "pizza", isPizza: true, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop" },
    { id: 13, name: "Atún", desc: "Queso, salsa de tomate, atún, olivas y orégano", price: 7.00, category: "pizza", isPizza: true, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop" },
    { id: 14, name: "Barbacoa", desc: "Salsa barbacoa, queso, ternera o pollo, cebolla y orégano", price: 7.00, category: "pizza", isPizza: true, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop" },
    { id: 15, name: "Super Almunia", desc: "Carne mix, champiñones, cebolla, tomate y pimiento verde", price: 7.00, category: "pizza", isPizza: true, image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?q=80&w=600&auto=format&fit=crop" },
    { id: 16, name: "Kebab", desc: "Carne de kebab (pollo o ternera), queso, salsa de tomate, cebolla, pimiento verde", price: 7.00, category: "pizza", isPizza: true, image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?q=80&w=600&auto=format&fit=crop" },
    { id: 17, name: "Carbonara", desc: "Nata, tomate, pollo o ternera, cebolla y orégano", price: 7.00, category: "pizza", isPizza: true, image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?q=80&w=600&auto=format&fit=crop" },
    { id: 18, name: "Diablo Picante", desc: "Pimiento verde, tomate, carne mix, pimiento, ajo y orégano", price: 7.00, category: "pizza", isPizza: true, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop" },
    { id: 19, name: "Al Gusto", desc: "Elige tus ingredientes favoritos", price: 7.00, category: "pizza", isPizza: true, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop" },
    { id: 20, name: "Nuggets", desc: "Tiras de pollo empanadas", price: 3.50, category: "nuggets", image: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=600&auto=format&fit=crop" },
    { id: 21, name: "Alitas de Pollo", desc: "Alitas de pollo crujientes", price: 4.00, category: "nuggets", image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?q=80&w=600&auto=format&fit=crop" },
    { id: 22, name: "Aros de Cebolla", desc: "Aros de cebolla rebozados", price: 3.50, category: "nuggets", image: "https://images.unsplash.com/photo-1639024471283-03518883512d?q=80&w=600&auto=format&fit=crop" },
    { id: 23, name: "Patatas Fritas", desc: "Patatas fritas clásicas", price: 2.50, category: "nuggets", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=600&auto=format&fit=crop" },
    { id: 24, name: "Patatas Bravas", desc: "Patatas fritas con salsa brava", price: 3.50, category: "nuggets", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=600&auto=format&fit=crop" },
    { id: 25, name: "Patatas Delux", desc: "Patatas fritas con salsa y queso", price: 3.50, category: "nuggets", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=600&auto=format&fit=crop" },
    { id: 26, name: "Palomitas de Pollo", desc: "Bocaditos de pollo crujientes", price: 4.00, category: "nuggets", image: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=600&auto=format&fit=crop" },
    { id: 27, name: "Falafel (6 und.)", desc: "Bolitas de garbanzo fritas", price: 3.50, category: "nuggets", image: "https://images.unsplash.com/photo-1593001874117-c99c800e3eb4?q=80&w=600&auto=format&fit=crop" },
    { id: 28, name: "Finger de Pollo", desc: "Tiras de pollo empanadas", price: 4.00, category: "nuggets", image: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=600&auto=format&fit=crop" },
    { id: 29, name: "Jalapeños", desc: "Ligeramente picantes", price: 4.00, category: "nuggets", image: "https://images.unsplash.com/photo-1596662951482-0c4ba74a6df6?q=80&w=600&auto=format&fit=crop" },
    { id: 30, name: "Chips Chis", desc: "Patatas, salsa, cama de gratinado, carne de ternera o pollo", price: 7.50, category: "nuggets", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=600&auto=format&fit=crop" },
    { id: 31, name: "Calamares", desc: "Aros de calamar fritos", price: 3.50, category: "nuggets", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=600&auto=format&fit=crop" },
    { id: 32, name: "Ternera con Patatas", desc: "Ternera, lechuga, tomate, cebolla y patatas", price: 7.50, category: "platos", image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=600&auto=format&fit=crop" },
    { id: 33, name: "Pollo", desc: "Pollo, lechuga, tomate, cebolla y patatas", price: 8.00, category: "platos", image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=600&auto=format&fit=crop" },
    { id: 34, name: "Mixto", desc: "Carne mixta, lechuga, tomate, cebolla y patatas", price: 7.50, category: "platos", image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=600&auto=format&fit=crop" },
    { id: 35, name: "Plato Mixto y Queso", desc: "Carne mixta, lechuga, tomate, cebolla y queso", price: 8.00, category: "platos", image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=600&auto=format&fit=crop" },
    { id: 36, name: "Nuggets (Plato)", desc: "Nuggets, lechuga, tomate y cebolla", price: 7.50, category: "platos", image: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=600&auto=format&fit=crop" },
    { id: 37, name: "Plato Mixto con Patatas", desc: "Ternera, Pollo, Lechuga, tomate, cebolla y patatas", price: 7.50, category: "platos", image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=600&auto=format&fit=crop" },
    { id: 38, name: "Vegetal con Patatas", desc: "Lechuga, cebolla, tomate, falafel y patatas", price: 7.50, category: "platos", image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=600&auto=format&fit=crop" },
    { id: 39, name: "Ternera con Queso", desc: "Ternera, lechuga, tomate, cebolla y queso", price: 8.00, category: "platos", image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=600&auto=format&fit=crop" },
    { id: 40, name: "Pollo con Queso y Patatas", desc: "Pollo, lechuga, tomate, cebolla, queso y patatas", price: 9.00, category: "platos", image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=600&auto=format&fit=crop" },
    { id: 41, name: "Mixto con Queso y Patatas", desc: "Carne mixta, lechuga, tomate, cebolla, queso y patatas", price: 8.00, category: "platos", image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=600&auto=format&fit=crop" },
    { id: 42, name: "Plato de Alitas (6 und.)", desc: "Lechuga, tomate, cebolla, alitas y patatas", price: 7.50, category: "platos", image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?q=80&w=600&auto=format&fit=crop" },
    { id: 43, name: "Plato Mixto con Patatas y Coca-Cola", desc: "Carne mixto, lechuga, cebolla, tomate, patatas y Coca-Cola", price: 9.30, category: "platos", image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=600&auto=format&fit=crop" },
    { id: 44, name: "Rollo de Ternera (normal)", desc: "Ternera, lechuga, tomate, cebolla y Salsa", price: 4.00, category: "rollo", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=600&auto=format&fit=crop" },
    { id: 45, name: "Rollo de Pollo (normal)", desc: "Pollo, lechuga, tomate, cebolla y salsa", price: 5.00, category: "rollo", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=600&auto=format&fit=crop" },
    { id: 46, name: "Rollo Mixto", desc: "Carne ternera y pollo, lechuga, tomate, cebolla de salsa", price: 4.50, category: "rollo", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=600&auto=format&fit=crop" },
    { id: 47, name: "Rollo de Ternera (solo carne)", desc: "Carne de ternera y salsa", price: 5.50, category: "rollo", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=600&auto=format&fit=crop" },
    { id: 48, name: "Rollo de Pollo (solo carne)", desc: "Carne de pollo y salsa", price: 6.00, category: "rollo", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=600&auto=format&fit=crop" },
    { id: 49, name: "Rollo Mixto (solo carne)", desc: "Carne de ternera y pollo y salsa", price: 5.50, category: "rollo", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=600&auto=format&fit=crop" },
    { id: 50, name: "Rollo Mixto con Queso", desc: "Carne de pollo y ternera, salsa y queso", price: 5.00, category: "rollo", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=600&auto=format&fit=crop" },
    { id: 51, name: "Rollo Mixto con Patatas", desc: "Carne de pollo y ternera, salsa y patatas", price: 5.00, category: "rollo", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=600&auto=format&fit=crop" },
    { id: 52, name: "Rollo Vegetal", desc: "Lechuga, Tomate, cebolla, falafel y queso", price: 5.00, category: "rollo", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=600&auto=format&fit=crop" },
    { id: 53, name: "Quesadilla (ternera o pollo)", desc: "Quesadilla clásica de ternera o pollo", price: 6.50, category: "rollo", image: "https://images.unsplash.com/photo-1618040996337-56904b7850b9?q=80&w=600&auto=format&fit=crop" },
    { id: 54, name: "Kebab de Ternera", desc: "Ternera, lechuga, tomate, cebolla y salsa", price: 4.00, category: "kebab", image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?q=80&w=600&auto=format&fit=crop" },
    { id: 55, name: "Kebab de Pollo", desc: "Carne pollo, lechuga, tomate, cebolla y salsa", price: 5.00, category: "kebab", image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?q=80&w=600&auto=format&fit=crop" },
    { id: 56, name: "Kebab Mixto", desc: "Carne de ternera y pollo, lechuga, tomate, cebolla y salsa", price: 4.50, category: "kebab", image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?q=80&w=600&auto=format&fit=crop" },
    { id: 57, name: "Kebab con Queso", desc: "Carne de ternera o pollo, queso y salsa", price: 5.00, category: "kebab", image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?q=80&w=600&auto=format&fit=crop" },
    { id: 58, name: "Kebab de Pollo con Queso", desc: "Carne de pollo y queso y salsa", price: 5.00, category: "kebab", image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?q=80&w=600&auto=format&fit=crop" },
    { id: 59, name: "Kebab Mixto con Queso", desc: "Carne de pollo y ternera, queso y salsa", price: 5.00, category: "kebab", image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?q=80&w=600&auto=format&fit=crop" },
    { id: 60, name: "Kebab de Ternera con Queso", desc: "Carne de ternera, queso y salsa", price: 5.00, category: "kebab", image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?q=80&w=600&auto=format&fit=crop" },
    { id: 61, name: "Kebab Vegetal Falafel", desc: "Lechuga, tomate, cebolla, falafel y salsa", price: 4.50, category: "kebab", image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?q=80&w=600&auto=format&fit=crop" },
    { id: 62, name: "Kebab Vegetal con Patatas", desc: "Lechuga, tomate, cebolla, patatas, falafel y salsa", price: 5.00, category: "kebab", image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?q=80&w=600&auto=format&fit=crop" },
    { id: 63, name: "Kebab Vegetal con Queso", desc: "Lechuga, tomate, cebolla, queso falafel y salsa", price: 5.00, category: "kebab", image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?q=80&w=600&auto=format&fit=crop" },
    { id: 64, name: "Kebab Solo Pollo", desc: "Carne de pollo y salsa", price: 6.00, category: "kebab", image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?q=80&w=600&auto=format&fit=crop" },
    { id: 65, name: "Kebab de Ternera (solo carne)", desc: "Carne de ternera y salsa", price: 5.50, category: "kebab", image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?q=80&w=600&auto=format&fit=crop" },
    { id: 66, name: "Hamburguesa de Ternera", desc: "Lechuga, tomate, cebolla y queso", price: 4.00, category: "hamburguesa", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop" },
    { id: 67, name: "Hamburguesa de Pollo", desc: "Lechuga, tomate, cebolla y queso", price: 4.00, category: "hamburguesa", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop" },
    { id: 68, name: "Menú Kebab", desc: "1 Kebab o Rollo de ternera o mixto + patatas + refresco 33ml", price: 7.00, category: "menu", image: "https://images.unsplash.com/photo-1610614819513-58e34989848b?q=80&w=600&auto=format&fit=crop" },
    { id: 69, name: "Menú Kebab de Pollo", desc: "1 Kebab o Rollo de pollo + patatas + refresco 33ml", price: 7.50, category: "menu", image: "https://images.unsplash.com/photo-1610614819513-58e34989848b?q=80&w=600&auto=format&fit=crop" },
    { id: 70, name: "Menú Hamburguesa", desc: "1 Hamburguesa de pollo o ternera + 1 refresco + 1 patatas", price: 7.00, category: "menu", image: "https://images.unsplash.com/photo-1594212844918-5e630d91b07d?q=80&w=600&auto=format&fit=crop" }
];

const PIZZA_SIZES = [
    { name: 'Pequeña (28cm)', price: 7.00 },
    { name: 'Grande (32cm)', price: 8.50 },
    { name: 'Familiar (38cm)', price: 10.00 },
    { name: 'Súper Familiar (46cm)', price: 13.50 }
];

// ============================================================
// 2. STORAGE HELPERS
// ============================================================
function loadOrdersFromStorage() {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) return JSON.parse(stored);
    } catch(e) { console.warn('Error loading orders', e); }
    return [];
}
function saveOrdersToStorage(orders) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(orders)); }
    catch(e) { console.warn('Error saving orders', e); }
}
function generateOrderId() {
    return 'ORD-' + Math.random().toString(36).substr(2, 6).toUpperCase();
}

// ============================================================
// 3. STATE
// ============================================================
let cart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || [];
let orderType = 'delivery';
let paymentMethod = 'cash';
let currentTotal = 0;

let currentCustomizationProduct = null;
let currentExtrasSelection = {};
let currentSelectedSize = null;
let editingCartItemIndex = null;

let myOrderId = localStorage.getItem(MY_ORDER_KEY) || null;
let lastKnownStatus = null;
let trackerPollInterval = null;

// ============================================================
// 4. DOM
// ============================================================
const menuGrid = document.getElementById('menu-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const cartToggle = document.getElementById('cart-toggle');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartDelivery = document.getElementById('cart-delivery');
const cartTotalPrice = document.getElementById('cart-total-price');
const deliveryRow = document.getElementById('delivery-row');
const checkoutBtn = document.getElementById('checkout-btn');
const checkoutModal = document.getElementById('checkout-modal');
const checkoutForm = document.getElementById('checkout-form');
const minOrderWarning = document.getElementById('min-order-warning');
const minOrderVal = document.getElementById('min-order-val');
const addressGroup = document.getElementById('address-group');
const custAddress = document.getElementById('cust-address');
const tableGroup = document.getElementById('table-group');
const custTable = document.getElementById('cust-table');
const payCashBtn = document.getElementById('pay-cash-btn');
const payCardBtn = document.getElementById('pay-card-btn');
const cashSection = document.getElementById('cash-section');
const cashPaidInput = document.getElementById('cash-paid');
const changeDisplay = document.getElementById('change-display');
const changeAmount = document.getElementById('change-amount');
const changeError = document.getElementById('change-error');
const submitOrderBtn = document.getElementById('submit-order-btn');

const extrasModal = document.getElementById('extras-modal');
const extrasModalTitle = document.getElementById('extras-modal-title');
const extrasModalBody = document.getElementById('extras-modal-body');
const extrasTotalEl = document.getElementById('extras-total');
const extrasConfirmBtn = document.getElementById('extras-confirm-btn');

const successToast = document.getElementById('successToast');
const toastMessage = document.getElementById('toastMessage');

const statusToast = document.getElementById('statusToast');
const statusToastMessage = document.getElementById('statusToastMessage');

const orderTracker = document.getElementById('orderTracker');
const otOrderId = document.getElementById('otOrderId');
const otSteps = document.getElementById('otSteps');
const otTotal = document.getElementById('otTotal');
const otUpdated = document.getElementById('otUpdated');

// ============================================================
// 5. HELPERS
// ============================================================
function getExtrasPrice(extras) {
    if (!extras) return 0;
    return Object.values(extras).reduce((sum, qty) => sum + qty, 0) * EXTRA_PRICE;
}
function getExtraName(id) {
    const e = AVAILABLE_EXTRAS.find(x => x.id === id);
    return e ? e.name : id;
}
function formatExtrasShort(extras) {
    if (!extras) return '';
    return Object.entries(extras)
        .filter(([_, qty]) => qty > 0)
        .map(([id, qty]) => `${getExtraName(id)}${qty > 1 ? ' x' + qty : ''}`)
        .join(', ');
}
function cloneExtras(extras) {
    return extras ? JSON.parse(JSON.stringify(extras)) : {};
}
function fmtEur(n) { return n.toFixed(2).replace('.', ',') + '€'; }
function pad2(n) { return String(n).padStart(2, '0'); }

// ============================================================
// 6. RENDER MENU
// ============================================================
function renderMenu(items) {
    menuGrid.innerHTML = '';
    items.forEach(item => {
        const card = document.createElement('div');
        card.classList.add('menu-card');
        const priceDisplay = item.isPizza ? `Desde ${PIZZA_SIZES[0].price.toFixed(2)}€` : `${item.price.toFixed(2)}€`;

        card.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${item.image}" alt="${item.name}" class="card-img" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1561651823-34feb02250e4?q=80&w=600&auto=format&fit=crop'">
            </div>
            <div class="card-content">
                <div class="card-header">
                    <h3 class="card-title">${item.name}</h3>
                    <span class="card-price">${priceDisplay}</span>
                </div>
                <p class="card-desc">${item.desc}</p>
                <button class="add-to-cart-btn" onclick="openCustomizationModal(${item.id})">
                    <i class="fa-solid fa-plus"></i> Añadir
                </button>
            </div>
        `;
        menuGrid.appendChild(card);
    });
}

// Filtros
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        if (filter === 'all') renderMenu(menuData);
        else renderMenu(menuData.filter(item => item.category === filter));
    });
});

// ============================================================
// 7. CUSTOMIZATION MODAL
// ============================================================
window.openCustomizationModal = function(productId, cartIndex = null) {
    let product;
    if (cartIndex !== null) {
        product = cart[cartIndex];
        editingCartItemIndex = cartIndex;
        currentExtrasSelection = cloneExtras(product.extras || {});
        currentSelectedSize = product.size || null;
    } else {
        product = menuData.find(p => p.id === productId);
        editingCartItemIndex = null;
        currentExtrasSelection = {};
        currentSelectedSize = product && product.isPizza ? PIZZA_SIZES[0] : null;
    }
    if (!product) return;
    currentCustomizationProduct = product;
    extrasModalTitle.textContent = `Personalizar: ${product.name}`;
    renderCustomizationBody();
    extrasModal.classList.add('active');
};

function renderCustomizationBody() {
    let html = '';
    if (currentCustomizationProduct.isPizza) {
        html += `<div class="size-selector-title">Selecciona el tamaño</div>`;
        html += `<div class="size-options">`;
        PIZZA_SIZES.forEach(size => {
            const isActive = currentSelectedSize && currentSelectedSize.name === size.name;
            html += `
                <button class="size-btn ${isActive ? 'active' : ''}" onclick="selectPizzaSize('${size.name}')">
                    ${size.name.split(' (')[0]}
                    <span class="size-price">${size.price.toFixed(2)}€</span>
                </button>`;
        });
        html += `</div>`;
    }

    html += `<div class="size-selector-title" style="margin-top: 10px;">Añadir extras (+${EXTRA_PRICE.toFixed(2)}€)</div>`;
    AVAILABLE_EXTRAS.forEach(extra => {
        const qty = currentExtrasSelection[extra.id] || 0;
        const selected = qty > 0;
        html += `
            <div class="extra-item ${selected ? 'selected' : ''}">
                <div class="extra-info">
                    <i class="fa-solid ${extra.icon}"></i>
                    <span class="extra-name">${extra.name}</span>
                </div>
                <div style="display:flex; align-items:center; gap:10px;">
                    <div class="extra-qty-controls">
                        <button class="extra-qty-btn" onclick="changeExtraQty('${extra.id}', -1)"><i class="fa-solid fa-minus"></i></button>
                        <span class="extra-qty-num">${qty}</span>
                        <button class="extra-qty-btn" onclick="changeExtraQty('${extra.id}', 1)"><i class="fa-solid fa-plus"></i></button>
                    </div>
                    <input type="checkbox" class="extra-checkbox" ${selected ? 'checked' : ''}
                        onchange="toggleExtra('${extra.id}', this.checked)">
                </div>
            </div>`;
    });

    extrasModalBody.innerHTML = html;
    updateCustomizationTotal();
}

window.selectPizzaSize = function(sizeName) {
    currentSelectedSize = PIZZA_SIZES.find(s => s.name === sizeName);
    renderCustomizationBody();
};

window.toggleExtra = function(extraId, checked) {
    if (checked) {
        if (!currentExtrasSelection[extraId]) currentExtrasSelection[extraId] = 1;
    } else {
        delete currentExtrasSelection[extraId];
    }
    renderCustomizationBody();
};

window.changeExtraQty = function(extraId, delta) {
    const current = currentExtrasSelection[extraId] || 0;
    const newQty = current + delta;
    if (newQty <= 0) delete currentExtrasSelection[extraId];
    else currentExtrasSelection[extraId] = newQty;
    renderCustomizationBody();
};

function updateCustomizationTotal() {
    let basePrice = currentCustomizationProduct.price;
    if (currentCustomizationProduct.isPizza && currentSelectedSize) {
        basePrice = currentSelectedSize.price;
    }
    const total = basePrice + getExtrasPrice(currentExtrasSelection);
    extrasTotalEl.textContent = fmtEur(total);
}

window.closeExtrasModal = function() {
    extrasModal.classList.remove('active');
    currentCustomizationProduct = null;
    currentExtrasSelection = {};
    currentSelectedSize = null;
    editingCartItemIndex = null;
};

extrasConfirmBtn.addEventListener('click', () => {
    if (!currentCustomizationProduct) return;
    if (currentCustomizationProduct.isPizza && !currentSelectedSize) {
        alert('Por favor, selecciona un tamaño para la pizza.');
        return;
    }
    const extras = cloneExtras(currentExtrasSelection);
    const size = currentCustomizationProduct.isPizza ? currentSelectedSize : null;
    const finalPrice = size ? size.price : currentCustomizationProduct.price;

    if (editingCartItemIndex !== null) {
        cart[editingCartItemIndex].extras = extras;
        cart[editingCartItemIndex].size = size;
        cart[editingCartItemIndex].price = finalPrice;
    } else {
        const identicalIndex = cart.findIndex(item =>
            item.id === currentCustomizationProduct.id &&
            JSON.stringify(item.extras || {}) === JSON.stringify(extras) &&
            JSON.stringify(item.size || null) === JSON.stringify(size || null)
        );
        if (identicalIndex > -1) {
            cart[identicalIndex].quantity += 1;
        } else {
            cart.push({
                id: currentCustomizationProduct.id,
                name: currentCustomizationProduct.name,
                price: finalPrice,
                quantity: 1,
                extras: extras,
                size: size
            });
        }
    }
    saveCart();
    updateCartUI();
    closeExtrasModal();
});

// ============================================================
// 8. CART
// ============================================================
window.updateQuantity = function(index, change) {
    if (!cart[index]) return;
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) cart.splice(index, 1);
    saveCart();
    updateCartUI();
};

function saveCart() {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    cartToggle.style.transform = 'scale(1.2)';
    setTimeout(() => cartToggle.style.transform = 'scale(1)', 200);

    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Tu carrito está vacío.</p>';
        cartSubtotal.textContent = '0.00€';
        cartDelivery.textContent = '0.00€';
        cartTotalPrice.textContent = '0.00€';
        checkoutBtn.disabled = true;
        minOrderWarning.style.display = 'none';
        deliveryRow.style.display = orderType === 'delivery' ? 'flex' : 'none';
        currentTotal = 0;
        return;
    }

    checkoutBtn.disabled = false;
    let subtotal = 0;

    cart.forEach((item, index) => {
        const extrasPrice = getExtrasPrice(item.extras);
        const lineTotal = (item.price + extrasPrice) * item.quantity;
        subtotal += lineTotal;
        const extrasText = formatExtrasShort(item.extras);
        const sizeText = item.size ? item.size.name : '';

        const el = document.createElement('div');
        el.classList.add('cart-item');
        el.innerHTML = `
            <div class="cart-item-top">
                <div class="cart-item-info">
                    <h4>${item.name} ${sizeText ? `<span style="font-size:0.8rem; color:var(--text-muted);">(${sizeText})</span>` : ''}</h4>
                    <p>${lineTotal.toFixed(2)}€</p>
                </div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="updateQuantity(${index}, -1)"><i class="fa-solid fa-minus"></i></button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${index}, 1)"><i class="fa-solid fa-plus"></i></button>
                </div>
            </div>
            ${extrasText ? `<div class="cart-item-extras"><i class="fa-solid fa-circle-plus"></i>${extrasText}</div>` : ''}
            <button class="cart-item-edit-extras" onclick="openCustomizationModal(${item.id}, ${index})">
                <i class="fa-solid fa-pen"></i> Editar
            </button>
        `;
        cartItemsContainer.appendChild(el);
    });

    let deliveryFee = 0;
    if (orderType === 'delivery') {
        deliveryRow.style.display = 'flex';
        deliveryFee = DELIVERY_FEE;
        if (subtotal >= MIN_ORDER_DELIVERY) {
            minOrderWarning.style.display = 'none';
            checkoutBtn.disabled = false;
        } else {
            minOrderWarning.style.display = 'block';
            minOrderVal.textContent = MIN_ORDER_DELIVERY.toFixed(2) + '€';
            checkoutBtn.disabled = true;
        }
    } else {
        deliveryRow.style.display = 'none';
        deliveryFee = 0;
        minOrderWarning.style.display = 'none';
        checkoutBtn.disabled = false;
    }

    currentTotal = subtotal + deliveryFee;
    cartSubtotal.textContent = subtotal.toFixed(2) + '€';
    cartDelivery.textContent = deliveryFee.toFixed(2) + '€';
    cartTotalPrice.textContent = currentTotal.toFixed(2) + '€';
}

// Order type
document.querySelectorAll('.order-type-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.order-type-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        orderType = btn.getAttribute('data-type');

        if (orderType === 'delivery') {
            addressGroup.style.display = 'block';
            custAddress.required = true;
        } else {
            addressGroup.style.display = 'none';
            custAddress.required = false;
            custAddress.value = '';
        }
        if (orderType === 'table') {
            tableGroup.style.display = 'block';
            custTable.required = true;
        } else {
            tableGroup.style.display = 'none';
            custTable.required = false;
            custTable.value = '';
        }
        updateCartUI();
    });
});

// Payment
window.setPaymentMethod = function(method) {
    paymentMethod = method;
    if (method === 'cash') {
        payCashBtn.classList.add('active');
        payCardBtn.classList.remove('active');
        cashSection.classList.add('active');
        cashPaidInput.required = true;
        calculateChange();
    } else {
        payCardBtn.classList.add('active');
        payCashBtn.classList.remove('active');
        cashSection.classList.remove('active');
        cashPaidInput.required = false;
        cashPaidInput.value = '';
        changeDisplay.style.display = 'none';
        changeError.style.display = 'none';
        submitOrderBtn.disabled = false;
    }
};

window.calculateChange = function() {
    const paid = parseFloat(cashPaidInput.value);
    if (isNaN(paid) || paid === 0) {
        changeDisplay.style.display = 'none';
        changeError.style.display = 'none';
        submitOrderBtn.disabled = false;
        return;
    }
    if (paid < currentTotal) {
        changeDisplay.style.display = 'none';
        changeError.style.display = 'block';
        submitOrderBtn.disabled = true;
    } else {
        const change = paid - currentTotal;
        changeAmount.textContent = change.toFixed(2) + '€';
        changeDisplay.style.display = 'flex';
        changeError.style.display = 'none';
        submitOrderBtn.disabled = false;
    }
};

function openCart() { cartSidebar.classList.add('open'); cartOverlay.classList.add('active'); }
function closeCart() { cartSidebar.classList.remove('open'); cartOverlay.classList.remove('active'); }

cartToggle.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

checkoutBtn.addEventListener('click', () => {
    closeCart();
    checkoutModal.classList.add('active');
    cashPaidInput.value = '';
    changeDisplay.style.display = 'none';
    changeError.style.display = 'none';
    setPaymentMethod('cash');
});

window.closeCheckout = function() { checkoutModal.classList.remove('active'); };

// ============================================================
// 9. TICKET (SLIP) EN FORMATO TEXTO PARA WHATSAPP
// ============================================================
function buildSlipText(order) {
    const d = new Date(order.createdAt);
    const dateStr = pad2(d.getDate()) + '/' + pad2(d.getMonth() + 1) + '/' + d.getFullYear();
    const timeStr = pad2(d.getHours()) + ':' + pad2(d.getMinutes());

    const typeLabel = order.orderType === 'delivery' ? 'DOMICILIO'
                    : order.orderType === 'pickup' ? 'RECOGER EN LOCAL'
                    : 'MESA ' + (order.tableNumber || '?');

    const L = [];
    L.push('*KEBAB EL RUEDO*');
    L.push('Doner Kebab & Pizzeria');
    L.push('Plaza La Paz, 1 - La Almunia');
    L.push('Tel: 976 812 695');
    L.push('------------------------------');
    L.push('*NUEVO PEDIDO:* ' + order.id);
    L.push('Fecha: ' + dateStr + ' - ' + timeStr);
    L.push('Tipo: *' + typeLabel + '*');
    L.push('------------------------------');
    L.push('*Cliente:* ' + order.customer.name);
    L.push('*Teléfono:* ' + order.customer.phone);
    if (order.orderType === 'delivery') {
        L.push('*Dirección:* ' + (order.address || '—'));
    }
    if (order.orderType === 'table') {
        L.push('*Mesa:* ' + (order.tableNumber || '—'));
    }
    L.push('------------------------------');
    L.push('*ARTÍCULOS*');

    order.items.forEach(item => {
        const extrasPrice = getExtrasPrice(item.extras);
        const lineTotal = (item.price + extrasPrice) * item.quantity;
        let line = `${item.quantity}x ${item.name}`;
        if (item.size) line += ` (${item.size.name})`;
        line += ` — ${lineTotal.toFixed(2)}€`;
        L.push(line);
        const ex = formatExtrasShort(item.extras);
        if (ex) L.push('   + ' + ex);
    });

    L.push('------------------------------');
    L.push('Subtotal: ' + order.subtotal.toFixed(2) + '€');
    if (order.deliveryFee > 0) {
        L.push('Envío: ' + order.deliveryFee.toFixed(2) + '€');
    }
    L.push('*TOTAL: ' + order.total.toFixed(2) + '€*');
    L.push('------------------------------');

    if (order.paymentMethod === 'cash') {
        L.push('Pago: *EFECTIVO*');
        L.push('Entrega: ' + order.cashPaid.toFixed(2) + '€ | Cambio: ' + order.change.toFixed(2) + '€');
    } else {
        L.push('Pago: *TARJETA (en local)*');
    }

    if (order.notes) {
        L.push('------------------------------');
        L.push('*NOTAS:* ' + order.notes);
    }

    L.push('------------------------------');
    L.push('Enviado desde la web de Kebab El Ruedo');

    return L.join('\n');
}

function buildWhatsAppUrl(order) {
    return 'https://wa.me/' + OWNER_WHATSAPP + '?text=' + encodeURIComponent(buildSlipText(order));
}

function sendSlipToWhatsApp(order) {
    const url = buildWhatsAppUrl(order);
    const win = window.open(url, '_blank');
    if (!win) {
        // Fallback si el navegador bloquea la ventana emergente
        window.location.href = url;
    }
}

window.resendOrderToWhatsApp = function() {
    if (!myOrderId) return;
    const orders = loadOrdersFromStorage();
    const order = orders.find(o => o.id === myOrderId);
    if (!order) { showToast('No se encontró el pedido.', 'fa-circle-exclamation'); return; }
    sendSlipToWhatsApp(order);
};

// ============================================================
// 10. CHECKOUT SUBMIT
// ============================================================
checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('cust-name').value.trim();
    const phone = document.getElementById('cust-phone').value.trim();
    const address = custAddress.value.trim();
    const tableNum = custTable.value.trim();
    const notes = document.getElementById('cust-notes').value.trim();
    const cashPaid = parseFloat(cashPaidInput.value) || 0;

    if (!name || !phone) { alert('Por favor, completa nombre y teléfono.'); return; }
    if (orderType === 'delivery' && !address) { alert('Por favor, indica la dirección de entrega.'); return; }
    if (orderType === 'table' && !tableNum) { alert('Por favor, indica el número de mesa.'); return; }
    if (paymentMethod === 'cash' && cashPaid < currentTotal) { alert('El efectivo no cubre el total del pedido.'); return; }

    const subtotal = currentTotal - (orderType === 'delivery' ? DELIVERY_FEE : 0);

    const order = {
        id: generateOrderId(),
        createdAt: new Date().toISOString(),
        customer: { name, phone },
        orderType,
        address: orderType === 'delivery' ? address : null,
        tableNumber: orderType === 'table' ? tableNum : null,
        notes,
        paymentMethod,
        cashPaid: paymentMethod === 'cash' ? cashPaid : null,
        change: paymentMethod === 'cash' ? +(cashPaid - currentTotal).toFixed(2) : null,
        items: cart.map(it => ({
            id: it.id,
            name: it.name,
            quantity: it.quantity,
            price: it.price,
            size: it.size,
            extras: it.extras
        })),
        subtotal: +subtotal.toFixed(2),
        deliveryFee: orderType === 'delivery' ? DELIVERY_FEE : 0,
        total: +currentTotal.toFixed(2),
        status: 'pending',
        statusUpdatedAt: new Date().toISOString()
    };

    const orders = loadOrdersFromStorage();
    orders.unshift(order);
    saveOrdersToStorage(orders);

    myOrderId = order.id;
    lastKnownStatus = 'pending';
    localStorage.setItem(MY_ORDER_KEY, myOrderId);

    // >>> Enviar el ticket directamente al WhatsApp del restaurante <<<
    sendSlipToWhatsApp(order);

    showToast(`¡Pedido ${order.id} enviado al restaurante!`, 'fa-circle-check');

    // Reset
    closeCheckout();
    checkoutForm.reset();
    cart = [];
    saveCart();
    updateCartUI();

    // Start tracking
    startOrderTracking();
});

// ============================================================
// 11. TOASTS
// ============================================================
let toastTimer = null;
function showToast(message, icon = 'fa-circle-check') {
    toastMessage.textContent = message;
    successToast.querySelector('i').className = 'fa-solid ' + icon;
    successToast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => successToast.classList.remove('show'), 4500);
}

let statusToastTimer = null;
function showStatusToast(message, cls) {
    statusToastMessage.textContent = message;
    statusToast.className = 'status-toast show' + (cls ? ' ' + cls : '');
    clearTimeout(statusToastTimer);
    statusToastTimer = setTimeout(() => statusToast.classList.remove('show'), 5000);
}

// ============================================================
// 12. ORDER TRACKER
// ============================================================
window.toggleTrackerCollapse = function() {
    orderTracker.classList.toggle('collapsed');
};

window.hideTracker = function() {
    orderTracker.classList.remove('show');
};

function showTracker() {
    orderTracker.classList.add('show');
}

function startOrderTracking() {
    if (!myOrderId) return;
    showTracker();
    refreshTracker();
    if (trackerPollInterval) clearInterval(trackerPollInterval);
    trackerPollInterval = setInterval(refreshTracker, 4000);
}

function refreshTracker() {
    if (!myOrderId) return;
    const orders = loadOrdersFromStorage();
    const order = orders.find(o => o.id === myOrderId);
    if (!order) { hideTracker(); return; }

    // Auto-progresión (demo sin panel de administración)
    const elapsed = (Date.now() - new Date(order.createdAt).getTime()) / 1000;
    let newStatus = order.status;
    if (newStatus === 'pending' && elapsed >= PROGRESS_PREPARING_AFTER) newStatus = 'preparing';
    if (newStatus === 'preparing' && elapsed >= PROGRESS_COMPLETED_AFTER) newStatus = 'completed';

    if (newStatus !== order.status) {
        order.status = newStatus;
        order.statusUpdatedAt = new Date().toISOString();
        saveOrdersToStorage(orders);
    }

    renderTracker(order);

    if (lastKnownStatus && lastKnownStatus !== order.status) {
        const step = TRACKER_STEPS.find(s => s.key === order.status);
        if (step) {
            showStatusToast(step.label + ' — ' + step.desc, 'status-' + order.status);
        }
    }
    lastKnownStatus = order.status;
}

function renderTracker(order) {
    otOrderId.textContent = order.id;
    otTotal.textContent = fmtEur(order.total);

    const upd = new Date(order.statusUpdatedAt || order.createdAt);
    otUpdated.textContent = 'Actualizado ' + pad2(upd.getHours()) + ':' + pad2(upd.getMinutes());

    const idx = TRACKER_STEPS.findIndex(s => s.key === order.status);
    let html = '';

    TRACKER_STEPS.forEach((step, i) => {
        let cls = '';
        let icon = step.icon;

        if (order.status === 'cancelled') {
            if (i === 0) { cls = 'cancelled'; icon = 'fa-circle-xmark'; }
        } else if (i < idx) {
            cls = 'completed';
            icon = 'fa-check';
        } else if (i === idx) {
            cls = 'active';
        }

        const label = (order.status === 'cancelled' && i === 0) ? 'Cancelado' : step.label;
        const desc = (order.status === 'cancelled' && i === 0) ? 'El pedido ha sido cancelado' : step.desc;

        html += `
            <div class="ot-step ${cls}">
                <div class="ot-step-icon"><i class="fa-solid ${icon}"></i></div>
                <div class="ot-step-line"></div>
                <div class="ot-step-content">
                    <div class="ot-step-title">${label}</div>
                    <div class="ot-step-desc">${desc}</div>
                </div>
            </div>
        `;
    });

    otSteps.innerHTML = html;
}

// ============================================================
// 13. INIT
// ============================================================
renderMenu(menuData);
updateCartUI();
setPaymentMethod('cash');

// Nav scroll
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
});

// Hamburger
document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('nav-menu').classList.toggle('active');
});
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        document.getElementById('nav-menu').classList.remove('active');
    });
});

// Si hay un pedido guardado, mostrar el tracker al cargar
if (myOrderId) {
    const existing = loadOrdersFromStorage().find(o => o.id === myOrderId);
    if (existing) startOrderTracking();
}