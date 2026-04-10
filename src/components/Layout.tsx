import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { CheckCircle2 } from 'lucide-react';

const Layout = () => {
  const { notification } = useCart();

  return (
    <div className="min-h-screen flex flex-col bg-white selection:bg-[#ff3f6c] selection:text-white overflow-x-hidden">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />

      {/* Standard Toast Notifications */}
      <div className="fixed bottom-8 right-8 z-[100] pointer-events-none p-4 max-w-sm w-full">
        <AnimatePresence mode="wait">
          {notification?.show && (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="pointer-events-auto bg-[#282c3f] text-white p-4 rounded-sm shadow-xl flex items-center gap-4"
            >
              <div className="w-8 h-8 bg-[#03a685] text-white rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle2 size={18} />
              </div>
              <div className="flex-1">
                <p className="text-[14px] font-bold text-white tracking-tight">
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
