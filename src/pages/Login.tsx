import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const auth = getAuth();
        try {
            if (isLogin) {
                await signInWithEmailAndPassword(auth, email, password);
            } else {
                await createUserWithEmailAndPassword(auth, email, password);
            }
            navigate('/shop');
        } catch (err: any) {
            setError(err.message || 'Authentication failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#feeef2] pt-32 pb-20 flex items-center justify-center px-4">
            <div className="bg-white w-full max-w-[420px] rounded-sm shadow-xl overflow-hidden">
                {/* Banner */}
                <div className="w-full aspect-[4/3] relative">
                    <img 
                        src="https://assets.myntassets.com/f_webp,dpr_1.5,q_60,w_400,c_limit,fl_progressive/assets/images/2022/9/6/98b25e23-649a-4091-8d80-1d9af696897a1662441961529-Banner_Login-page-400.png" 
                        alt="Login Banner" 
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Form Section */}
                <div className="p-10 space-y-8">
                    <div className="space-y-1">
                        <h1 className="text-[20px] font-bold text-[#424553]">
                            {isLogin ? 'Login' : 'Signup'} <span className="text-[14px] text-[#535766] font-normal tracking-tight">or</span> {isLogin ? 'Signup' : 'Login'}
                        </h1>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-4">
                            <input 
                                type="email" 
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Email Address*" 
                                className="w-full border border-[#d4d5d9] px-4 py-3 rounded-sm text-sm outline-none focus:border-[#282c3f] transition-all"
                            />
                            <input 
                                type="password" 
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Password*" 
                                className="w-full border border-[#d4d5d9] px-4 py-3 rounded-sm text-sm outline-none focus:border-[#282c3f] transition-all"
                            />
                        </div>

                        {error && <p className="text-sm text-red-500 font-medium">{error}</p>}

                        <p className="text-[12px] text-[#282c3f]/60 leading-relaxed">
                            By continuing, I agree to the <span className="text-[#ff3f6c] font-bold cursor-pointer">Terms of Use</span> & <span className="text-[#ff3f6c] font-bold cursor-pointer">Privacy Policy</span>
                        </p>

                        <button 
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#ff3f6c] text-white py-3.5 rounded-sm font-bold text-[14px] uppercase tracking-wider hover:bg-[#f33560] transition-all disabled:opacity-70"
                        >
                            {loading ? 'Processing...' : 'Continue'}
                        </button>

                        <div className="text-[12px] text-[#282c3f]/60 text-center">
                            Have trouble logging in? <span className="text-[#ff3f6c] font-bold cursor-pointer">Get help</span>
                        </div>
                    </form>
                </div>

                {/* Toggle */}
                <div className="p-6 border-t border-[#f5f5f6] text-center">
                    <button 
                        onClick={() => { setIsLogin(!isLogin); setError(''); }}
                        className="text-[#ff3f6c] font-bold text-[14px]"
                    >
                        {isLogin ? "New to Driplet? Create an account" : "Already have an account? Login"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Login;
