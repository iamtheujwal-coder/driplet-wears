import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { Terminal } from 'lucide-react';

const Layout = () => {
  const { notification } = useCart();

  return (
    <div className="min-h-screen flex flex-col pt-24 bg-[var(--noir-bg)] overflow-hidden relative">
      {/* Background Decor - Industrial Glows */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[var(--noir-primary)]/5 blur-[150px] -z-10 animate-pulse pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-[var(--noir-secondary)]/5 blur-[150px] -z-10 animate-pulse pointer-events-none delay-1000"></div>

      {/* Terminal Grid Background Overlay (Subtle) */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] pointer-events-none -z-5"></div>

      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />

      {/* Industrial Notifications */}
      <div className="fixed bottom-12 right-12 z-[100] pointer-events-none">
        <AnimatePresence>
          {notification?.show && (
            <motion.div
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="glass-card !bg-[var(--noir-bg)]/90 border-[var(--noir-primary)] p-6 pr-12 shadow-[0_0_30px_rgba(var(--noir-primary-rgb),0.2)] flex items-center gap-4"
            >
              <div className="w-1.5 h-6 bg-[var(--noir-primary)] animate-pulse"></div>
              <div>
                <span className="text-[8px] font-black tracking-[0.4em] text-zinc-500 uppercase block mb-1">SYSTEM_STATUS // UPDATED</span>
                <p className="text-[10px] font-black tracking-[0.2em] uppercase text-white italic flex items-center gap-3">
                  <Terminal size={12} className="text-[var(--noir-primary)]" />
                  {notification.message}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Layout;
