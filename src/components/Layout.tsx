import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { MessageSquare, CheckCircle2 } from 'lucide-react';

const Layout = () => {
  const { notification } = useCart();

  return (
    <div className="min-h-screen flex flex-col pt-20 bg-white selection:bg- param($m) $m.Value -replace 'blue-', 'indigo-'  selection:text- param($m) $m.Value -replace 'blue-', 'indigo-' ">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />

      {/* Modern Toast Notifications */}
      <div className="fixed bottom-8 right-8 z-[100] pointer-events-none p-4 max-w-sm w-full">
        <AnimatePresence>
          {notification?.show && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="pointer-events-auto bg-slate-900 text-white p-5 rounded-2xl shadow-2xl shadow-slate-200/50 flex items-center gap-4 border border-slate-800"
            >
              <div className="w-10 h-10 bg-indigo-700/20 text-indigo-500 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle2 size={20} />
              </div>
              <div className="flex-1">
                <span className="text-[10px] font-black tracking-widest text-slate-500 uppercase block mb-1">Update</span>
                <p className="text-sm font-bold text-white tracking-tight">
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
