import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';

import { CartProvider } from './context/CartContext';
import { WalletProvider } from './context/WalletContext';
import { OrderProvider } from './context/OrderContext';
import { NotificationProvider } from './context/NotificationContext';

import Marketplace from './components/Marketplace';
import CartDrawer from './components/CartDrawer';
import WalletModal from './components/WalletModal';
import OrdersModal from './components/OrdersModal';
import ProductDetailsModal from './components/ProductDetailsModal';
import NotificationToast from './components/NotificationToast';
import HeroSection from './components/HeroSection';
import HowItWorksSection from './components/HowItWorksSection';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWalletOpen, setIsWalletOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  return (
    <div className="App">
      <NotificationProvider>
        <CartProvider>
          <WalletProvider>
            <OrderProvider>
              <Header
                onOpenCart={() => setIsCartOpen(true)}
                onOpenWallet={() => setIsWalletOpen(true)}
                onOpenOrders={() => setIsOrdersOpen(true)}
              />
              <main>
                <HeroSection />
                <HowItWorksSection />
                <div id="marketplace">
                  <Marketplace onViewDetails={() => setIsDetailsOpen(true)} />
                </div>
              </main>
              <Footer />
              <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
              <WalletModal isOpen={isWalletOpen} onClose={() => setIsWalletOpen(false)} />
              <OrdersModal isOpen={isOrdersOpen} onClose={() => setIsOrdersOpen(false)} />
              <ProductDetailsModal isOpen={isDetailsOpen} onClose={() => setIsDetailsOpen(false)} />
              <NotificationToast />
            </OrderProvider>
          </WalletProvider>
        </CartProvider>
      </NotificationProvider>
    </div>
  );
}

export default App;
