import React, { useEffect, useState } from 'react';
import { fetchHealth, fetchItems } from './api';
import OfferBanner from './components/OfferBanner';
import Header from './components/Header';
import Footer from './components/Footer';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import HomePage from './pages/HomePage';
import CategoriesPage from './pages/CategoriesPage';
import PricePage from './pages/PricePage';
import PanchangamPage from './pages/PanchangamPage';
import ReviewsPage from './pages/ReviewsPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [showOffer, setShowOffer] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [backendStatus, setBackendStatus] = useState('checking');
  const [backendItems, setBackendItems] = useState([]);

  useEffect(() => {
    let active = true;
    Promise.all([fetchHealth(), fetchItems()])
      .then(([health, items]) => {
        if (!active) return;
        setBackendStatus(health.status === 'ok' ? 'connected' : 'error');
        setBackendItems(items);
      })
      .catch(() => {
        if (!active) return;
        setBackendStatus('disconnected');
      });
    return () => {
      active = false;
    };
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const handleNavigate = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSelectedCategory('All');
    setActivePage('categories');
  };

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) => (item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`Added "${product.name}" to cart`);
  };

  const handleUpdateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleConfirmOrder = ({ name }) => {
    setCart([]);
    setCheckoutOpen(false);
    setCartOpen(false);
    showToast(`Om Sai Ram, ${name}! Your sacred order is confirmed.`);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <>
      <OfferBanner visible={showOffer} onClose={() => setShowOffer(false)} />
      <Header
        activePage={activePage}
        onNavigate={handleNavigate}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
      />

      {activePage === 'home' && (
        <HomePage
          onNavigate={handleNavigate}
          onSelectCategory={setSelectedCategory}
          onSelectProduct={setSelectedProduct}
          onAddToCart={handleAddToCart}
        />
      )}
      {activePage === 'categories' && (
        <CategoriesPage
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onSelectProduct={setSelectedProduct}
          onAddToCart={handleAddToCart}
        />
      )}
      {activePage === 'price' && (
        <PricePage onAddToCart={handleAddToCart} onSelectProduct={setSelectedProduct} />
      )}
      {activePage === 'panchangam' && <PanchangamPage />}
      {activePage === 'reviews' && <ReviewsPage onShowToast={showToast} />}
      {activePage === 'contact' && <ContactPage onShowToast={showToast} />}

      <Footer onNavigate={handleNavigate} />

      <a
        href="https://wa.me/919000000000?text=Namaste%20Sai%20Shoppee!%20I%20would%20like%20to%20know%20more%20about%20your%20devotional%20products."
        target="_blank"
        rel="noopener noreferrer"
        className="floating-wa"
        aria-label="Chat on WhatsApp"
      >
        WhatsApp
      </a>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        open={checkoutOpen}
        total={cartTotal}
        onClose={() => setCheckoutOpen(false)}
        onConfirmOrder={handleConfirmOrder}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </>
  );
}
