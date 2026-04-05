import React, { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

const Login: React.FC = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [error, setError] = useState<string>("");
    const [message, setMessage] = useState<string>("");
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setMessage("");

        if (!email || password.length < 6 || (!isLogin && !name)) {
            setError(isLogin ? "Email required and password min 6 chars." : "All fields are required, password min 6 chars.");
            return;
        }

        try {
            if (isLogin) {
                const res = await API.post<{ token: string }>("/auth/login", { email, password });
                localStorage.setItem("token", res.data.token);
                navigate("/dashboard");
            } else {
                await API.post("/auth/register", { name, email, password });
                setMessage("Registration successful! Please log in.");
                setIsLogin(true);
                setPassword("");
            }
        } catch (err: any) {
            setError(err.response?.data?.message || (isLogin ? "Login failed" : "Registration failed"));
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 selection:bg-indigo-500/30">
            <div className="w-full max-w-md relative">
                {/* Decorative glows */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -mt-20 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl -z-10"></div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 -mb-20 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl -z-10"></div>
                
                <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl">
                    <div className="flex flex-col items-center mb-8">
                        <div className="w-12 h-12 rounded-2xl bg-linear-to-tr from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 mb-4">
                            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
                        </div>
                        <h2 className="text-2xl font-bold tracking-tight text-white">{isLogin ? "Welcome back" : "Create an account"}</h2>
                        <p className="text-slate-400 text-sm mt-1">{isLogin ? "Log in to access your properties" : "Join LuxeEstates today"}</p>
                    </div>

                    {error && (
                        <div className="mb-6 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm flex items-center gap-2">
                            <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            {error}
                        </div>
                    )}
                    
                    {message && (
                        <div className="mb-6 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-sm flex items-center gap-2">
                            <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                            {message}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        {!isLogin && (
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Full Name</label>
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full bg-slate-950/50 border border-white/5 text-white p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all placeholder:text-slate-600"
                                />
                            </div>
                        )}
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Email Address</label>
                            <input
                                type="email"
                                placeholder="name@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-slate-950/50 border border-white/5 text-white p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all placeholder:text-slate-600"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5 ml-1">Password</label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-slate-950/50 border border-white/5 text-white p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all placeholder:text-slate-600"
                            />
                        </div>
                        
                        <button className="w-full mt-2 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold p-3.5 rounded-xl transition-all duration-300 shadow-lg shadow-indigo-500/25 active:scale-[0.98]">
                            {isLogin ? "Sign In" : "Sign Up"}
                        </button>
                    </form>
                    
                    <div className="mt-8 text-center text-sm text-slate-400">
                        {isLogin ? "Don't have an account?" : "Already have an account?"}
                        <button 
                            type="button" 
                            onClick={() => { setIsLogin(!isLogin); setError(""); setMessage(""); }}
                            className="ml-2 text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
                        >
                            {isLogin ? "Sign up" : "Log in"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;