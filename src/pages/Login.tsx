import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, Github, ArrowRight, Shield, Fingerprint, Sparkles, Star, Globe } from 'lucide-react';

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);

    const benefits = [
        { icon: <Star size={20} />, title: "Premium Access", desc: "Priority entry to our limited edition seasonal drops" },
        { icon: <Shield size={20} />, title: "Concierge Service", desc: "Dedicated support and personalized style consultations" },
        { icon: <Globe size={20} />, title: "Global Membership", desc: "Exclusive invitations to international brand events" }
    ];

    return (
        <div className="min-h-screen bg-white pt-48 pb-32 flex items-center justify-center relative overflow-hidden">
            {/* BACKGROUND DECORATIVE ELEMENT */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.02, scale: 1 }}
                transition={{ duration: 3 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[45vw] font-black text-slate-900 select-none pointer-events-none uppercase -z-0 tracking-tighter"
            >
                CURATE
            </motion.div>

            <div className="container-wide relative z-10 px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
                    
                    {/* Left Side - Brand Narrative */}
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
                        className="hidden lg:block space-y-20 pt-10"
                    >
                        <div className="space-y-8">
                            <div className="flex items-center gap-4">
                                <span className="text-[10px] font-black tracking-[0.5em] text-indigo-700 uppercase">Driplet / Member Access</span>
                                <div className="h-[1px] w-24 bg-slate-100"></div>
                            </div>
                            <h1 className="h1 tracking-ultra-tight">
                                Elevate Your <br /> 
                                <span className="text-indigo-700">Experience.</span>
                            </h1>
                            <p className="text-xl text-slate-500 font-medium max-w-md leading-relaxed pt-4">
                                Join our exclusive community to unlock curated collections, personalized style insights, and premium membership rewards.
                            </p>
                        </div>

                        <div className="space-y-12">
                            {benefits.map((item, i) => (
                                <motion.div 
                                    key={i} 
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.4 + (i * 0.1), duration: 0.8 }}
                                    className="flex gap-8 group items-center"
                                >
                                    <div className="w-16 h-16 rounded-[1.5rem] bg-slate-50 text-slate-400 group-hover:text-indigo-700 group-hover:bg- param($m) $m.Value -replace 'blue-', 'indigo-'  transition-all duration-500 flex items-center justify-center border border-slate-100 shadow-sm">
                                        {item.icon}
                                    </div>
                                    <div className="space-y-1 flex-1">
                                        <h3 className="text-sm font-black tracking-widest uppercase text-slate-900 leading-none mb-1 group-hover:text-indigo-700 transition-colors">{item.title}</h3>
                                        <p className="text-sm text-slate-400 font-medium">{item.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Side - Auth Card */}
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
                        className="bg-white p-12 md:p-20 rounded-[4rem] shadow-premium border border-slate-50 relative overflow-hidden group"
                    >
                        {/* Mode Toggle */}
                        <div className="flex gap-12 mb-16 relative">
                            <button 
                                onClick={() => setIsLogin(true)}
                                className={`text-[10px] font-black tracking-[0.4em] uppercase transition-all pb-4 relative z-10 ${isLogin ? 'text-slate-900' : 'text-slate-300 hover:text-slate-500'}`}
                            >
                                SIGN IN
                                {isLogin && <motion.div layoutId="authUnderline" className="absolute bottom-0 left-0 w-full h-[2px] bg-indigo-700" />}
                            </button>
                            <button 
                                onClick={() => setIsLogin(false)}
                                className={`text-[10px] font-black tracking-[0.4em] uppercase transition-all pb-4 relative z-10 ${!isLogin ? 'text-slate-900' : 'text-slate-300 hover:text-slate-500'}`}
                            >
                                REGISTER
                                {!isLogin && <motion.div layoutId="authUnderline" className="absolute bottom-0 left-0 w-full h-[2px] bg-indigo-700" />}
                            </button>
                        </div>

                        <AnimatePresence mode="wait">
                            <motion.form 
                                key={isLogin ? 'login' : 'signup'}
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                transition={{ duration: 0.5 }}
                                className="space-y-10 relative z-10"
                                onSubmit={(e) => e.preventDefault()}
                            >
                                {!isLogin && (
                                    <div className="space-y-3 group">
                                        <label className="text-[10px] font-black tracking-widest uppercase text-slate-400 group-focus-within:text-indigo-700 transition-colors">
                                            Full Name
                                        </label>
                                        <div className="relative">
                                            <User className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-700 transition-colors" size={20} />
                                            <input required type="text" className="w-full bg-slate-50 border border-slate-50 py-5 pl-16 pr-8 rounded-2xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600/10 focus:bg-white focus:border-indigo-700/20 transition-all placeholder:text-slate-300" placeholder="Curator Shadow" />
                                        </div>
                                    </div>
                                )}

                                <div className="space-y-3 group">
                                    <label className="text-[10px] font-black tracking-widest uppercase text-slate-400 group-focus-within:text-indigo-700 transition-colors">
                                        Email Address
                                    </label>
                                    <div className="relative">
                                        <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-700 transition-colors" size={20} />
                                        <input required type="email" className="w-full bg-slate-50 border border-slate-50 py-5 pl-16 pr-8 rounded-2xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600/10 focus:bg-white focus:border-indigo-700/20 transition-all placeholder:text-slate-300" placeholder="email@example.com" />
                                    </div>
                                </div>

                                <div className="space-y-3 group">
                                    <div className="flex justify-between items-center">
                                       <label className="text-[10px] font-black tracking-widest uppercase text-slate-400 group-focus-within:text-indigo-700 transition-colors">
                                           Password
                                       </label>
                                       {isLogin && (
                                          <button type="button" className="text-[8px] font-black tracking-widest uppercase text-slate-300 hover:text-indigo-700 transition-colors">Forgot Security Key?</button>
                                       )}
                                    </div>
                                    <div className="relative">
                                        <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-700 transition-colors" size={20} />
                                        <input required type="password" className="w-full bg-slate-50 border border-slate-50 py-5 pl-16 pr-8 rounded-2xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600/10 focus:bg-white focus:border-indigo-700/20 transition-all placeholder:text-slate-300" placeholder="••••••••" />
                                    </div>
                                </div>

                                <div className="pt-8">
                                    <button className="btn-primary w-full py-6 text-xl flex items-center justify-center gap-4 shadow-xl shadow-indigo-600/20 active:scale-[0.98] transition-all group">
                                        {isLogin ? 'Sign In Now' : 'Join Membership'}
                                        <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform" />
                                    </button>
                                </div>

                                <div className="flex items-center gap-8 py-4">
                                    <div className="flex-1 h-[1px] bg-slate-100"></div>
                                    <span className="text-[9px] font-black tracking-[0.3em] text-slate-300 uppercase">Social Authentication</span>
                                    <div className="flex-1 h-[1px] bg-slate-100"></div>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <button type="button" className="flex items-center justify-center gap-3 py-4 bg-white border border-slate-100 rounded-2xl text-[10px] font-black tracking-widest uppercase hover:bg-slate-50 hover:border-slate-200 transition-all group">
                                        <Github size={18} className="group-hover:rotate-12 transition-transform text-slate-900" /> Github
                                    </button>
                                    <button type="button" className="flex items-center justify-center gap-3 py-4 bg-white border border-slate-100 rounded-2xl text-[10px] font-black tracking-widest uppercase hover:bg-slate-50 hover:border-slate-200 transition-all group">
                                        <div className="w-4 h-4 bg-indigo-700 rounded-full flex items-center justify-center text-[10px] text-white font-black group-hover:scale-125 transition-transform">G</div> Google
                                    </button>
                                </div>
                            </motion.form>
                        </AnimatePresence>
                        
                        <div className="mt-16 flex items-center justify-center gap-6 opacity-30 grayscale pointer-events-none">
                            <Shield size={18} />
                            <div className="h-[1px] w-24 bg-slate-200"></div>
                            <Sparkles size={18} className="text-indigo-700 grayscale-0 opacity-100" />
                            <div className="h-[1px] w-24 bg-slate-200"></div>
                            <Fingerprint size={18} />
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Login;
