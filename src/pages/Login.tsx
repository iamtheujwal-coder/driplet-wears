import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, Github, ArrowRight, Zap, Shield, Fingerprint } from 'lucide-react';

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);

    const rewards = [
        { icon: <Zap size={18} />, title: "EARLY_ACCESS_NODES", desc: "24H_HEADSTART_ON_SEASONAL_DROPS" },
        { icon: <Shield size={18} />, title: "STYLE_ANALYTICS_V.01", desc: "PERSONALIZED_CURATION_ALGORITHMS" },
        { icon: <Fingerprint size={18} />, title: "SYNDICATE_REWARDS", desc: "EXCLUSIVE_LOG_COLLECTIBLES_&_ASSETS" }
    ];

    return (
        <div className="min-h-screen bg-[var(--noir-bg)] pt-32 pb-24 flex items-center justify-center">
            <div className="container max-w-6xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                    
                    {/* Left Side - Brand Narrative - Industrial Protocol */}
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="hidden lg:block space-y-16"
                    >
                        <div className="space-y-8">
                            <span className="text-[var(--noir-secondary)] font-black tracking-[0.5em] text-[10px] uppercase flex items-center gap-3">
                                <div className="w-1.5 h-1.5 bg-[var(--noir-secondary)] animate-pulse"></div> UPLINK_REQUIRED // SECURITY_INIT
                            </span>
                            <h1 className="text-7xl font-black tracking-tighter uppercase leading-[0.8] italic">
                                JOIN THE <br /> 
                                <span className="text-transparent stroke-noir">SYNDICATE.</span>
                            </h1>
                            <p className="text-[10px] text-zinc-500 font-bold tracking-[0.3em] uppercase max-w-md leading-loose italic">
                                AUTHENTICATE_TO_ACCESS_ENCRYPTED_DROPS, STYLE_ANALYTICS, AND_V.01_COMMUNITY_PROTOCOLS.
                            </p>
                        </div>

                        <div className="space-y-10">
                            {rewards.map((item, i) => (
                                <motion.div 
                                    key={i} 
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 + (i * 0.1) }}
                                    className="flex gap-8 group"
                                >
                                    <div className="text-[var(--noir-primary)] mt-1 group-hover:scale-125 transition-transform duration-500">
                                        {item.icon}
                                    </div>
                                    <div className="space-y-2 border-l border-zinc-900 pl-6 group-hover:border-[var(--noir-primary)] transition-colors">
                                        <h3 className="text-[10px] font-black tracking-[0.4em] uppercase text-white group-hover:text-[var(--noir-primary)] transition-colors italic">{item.title}</h3>
                                        <p className="text-[8px] text-zinc-600 font-bold tracking-widest uppercase italic">{item.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Side - Auth Card - Glassmorphic Terminal */}
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass-card p-12 md:p-20 relative overflow-hidden group border-t-2 border-zinc-900 hover:border-[var(--noir-primary)] transition-all duration-700"
                    >
                        {/* Mode Toggle - Industrial Interface */}
                        <div className="flex gap-12 mb-16 relative">
                            <button 
                                onClick={() => setIsLogin(true)}
                                className={`text-[10px] font-black tracking-[0.5em] uppercase transition-all relative z-10 ${isLogin ? 'text-white' : 'text-zinc-600 hover:text-zinc-400'}`}
                            >
                                LOGIN
                                {isLogin && <motion.div layoutId="underline" className="absolute -bottom-4 left-0 w-full h-1 bg-[var(--noir-primary)] shadow-[0_0_15px_rgba(var(--noir-primary-rgb),0.5)]" />}
                            </button>
                            <button 
                                onClick={() => setIsLogin(false)}
                                className={`text-[10px] font-black tracking-[0.5em] uppercase transition-all relative z-10 ${!isLogin ? 'text-white' : 'text-zinc-600 hover:text-zinc-400'}`}
                            >
                                INITIATE
                                {!isLogin && <motion.div layoutId="underline" className="absolute -bottom-4 left-0 w-full h-1 bg-[var(--noir-secondary)] shadow-[0_0_15px_rgba(var(--noir-secondary-rgb),0.5)]" />}
                            </button>
                            <div className="absolute -bottom-4 left-0 w-full h-[1px] bg-zinc-900"></div>
                        </div>

                        <AnimatePresence mode="wait">
                            <motion.form 
                                key={isLogin ? 'login' : 'signup'}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="space-y-10 relative z-10"
                            >
                                {!isLogin && (
                                    <div className="space-y-3">
                                        <label className="text-[9px] font-black tracking-[0.5em] uppercase text-zinc-500 flex items-center gap-3">
                                            <div className="w-1 h-1 bg-zinc-800"></div> CODENAME
                                        </label>
                                        <div className="relative">
                                            <User className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-800 group-focus-within:text-[var(--noir-primary)] transition-colors" size={14} />
                                            <input required type="text" className="w-full bg-[var(--noir-bg)] border border-zinc-900 py-5 pl-14 pr-8 text-[11px] font-black tracking-[0.3em] uppercase text-white focus:outline-none focus:border-[var(--noir-primary)] transition-all rounded-sm placeholder:text-zinc-900" placeholder="ENTER_IDENTITY" />
                                        </div>
                                    </div>
                                )}

                                <div className="space-y-3">
                                    <label className="text-[9px] font-black tracking-[0.5em] uppercase text-zinc-500 flex items-center gap-3">
                                        <div className="w-1 h-1 bg-zinc-800"></div> OPERATOR_ID
                                    </label>
                                    <div className="relative">
                                        <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-800 group-focus-within:text-[var(--noir-secondary)] transition-colors" size={14} />
                                        <input required type="email" className="w-full bg-[var(--noir-bg)] border border-zinc-900 py-5 pl-14 pr-8 text-[11px] font-black tracking-[0.3em] uppercase text-white focus:outline-none focus:border-[var(--noir-secondary)] transition-all rounded-sm placeholder:text-zinc-900" placeholder="ENTER_UPLINK_EMAIL" />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[9px] font-black tracking-[0.5em] uppercase text-zinc-500 flex items-center gap-3">
                                        <div className="w-1 h-1 bg-zinc-800"></div> ACCESS_KEY
                                    </label>
                                    <div className="relative">
                                        <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-800 group-focus-within:text-[var(--noir-primary)] transition-colors" size={14} />
                                        <input required type="password" className="w-full bg-[var(--noir-bg)] border border-zinc-900 py-5 pl-14 pr-8 text-[11px] font-black tracking-[0.3em] uppercase text-white focus:outline-none focus:border-[var(--noir-primary)] transition-all rounded-sm placeholder:text-zinc-900" placeholder="ENTER_ENCRYPTED_KEY" />
                                    </div>
                                </div>

                                <div className="pt-6">
                                    <button className="btn-primary w-full justify-center group py-6 relative overflow-hidden">
                                        <span className="relative z-10 flex items-center gap-4 group-hover:scale-105 transition-transform">
                                            {isLogin ? 'ESTABLISH_CONNECTION' : 'INITIATE_UPLINK'}
                                            <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-500" />
                                        </span>
                                        <div className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                                    </button>
                                </div>

                                <div className="flex items-center gap-6 py-6">
                                    <div className="flex-1 h-[1px] bg-zinc-900"></div>
                                    <span className="text-[8px] font-black tracking-[0.5em] text-zinc-800 uppercase italic">SOCIAL_UPLINK</span>
                                    <div className="flex-1 h-[1px] bg-zinc-900"></div>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <button type="button" className="btn-secondary flex items-center justify-center gap-4 py-4 text-[9px] group hover:bg-[var(--noir-primary)] hover:text-black hover:border-transparent transition-all">
                                        <Github size={14} className="group-hover:rotate-12 transition-transform" /> <span className="tracking-[0.3em] mt-0.5">GITHUB</span>
                                    </button>
                                    <button type="button" className="btn-secondary flex items-center justify-center gap-4 py-4 text-[9px] group hover:bg-[var(--noir-secondary)] hover:text-black hover:border-transparent transition-all">
                                        <Zap size={14} className="group-hover:scale-125 animate-pulse" /> <span className="tracking-[0.3em] mt-0.5">GOOGLE</span>
                                    </button>
                                </div>
                            </motion.form>
                        </AnimatePresence>
                        
                        {/* Ambient Background Text */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-black text-white/1 uppercase italic tracking-tighter -z-0 select-none pointer-events-none group-hover:text-white/2 transition-all duration-1000">AUTH</div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Login;
