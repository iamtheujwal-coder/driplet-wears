import { useState } from 'react';

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);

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

                    <div className="space-y-6">
                        <div className="relative group">
                            <input 
                                type="text" 
                                placeholder="Mobile Number or Email*" 
                                className="w-full border border-[#d4d5d9] px-4 py-3 rounded-sm text-sm outline-none focus:border-[#282c3f] transition-all"
                            />
                        </div>

                        <p className="text-[12px] text-[#282c3f]/60 leading-relaxed">
                            By continuing, I agree to the <span className="text-[#ff3f6c] font-bold cursor-pointer">Terms of Use</span> & <span className="text-[#ff3f6c] font-bold cursor-pointer">Privacy Policy</span>
                        </p>

                        <button className="w-full bg-[#ff3f6c] text-white py-3.5 rounded-sm font-bold text-[14px] uppercase tracking-wider hover:bg-[#f33560] transition-all">
                            Continue
                        </button>

                        <div className="text-[12px] text-[#282c3f]/60 text-center">
                            Have trouble logging in? <span className="text-[#ff3f6c] font-bold cursor-pointer">Get help</span>
                        </div>
                    </div>
                </div>

                {/* Toggle - Mock link */}
                <div className="p-6 border-t border-[#f5f5f6] text-center">
                    <button 
                        onClick={() => setIsLogin(!isLogin)}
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
