import React, { useEffect, useState } from "react";
import API from "../api/api";
import PropertyCard from "../components/PropertyCard";
import { useNavigate } from "react-router-dom";

interface Property {
    _id: string;
    name: string;
    image?: string;
    price?: string;
    location?: string;
}

interface Favourite {
    _id: string;
    propertyName: string;
}

interface User {
    name: string;
    role: string;
}

const Dashboard: React.FC = () => {
    const [user, setUser] = useState<User>({ name: "", role: "" });
    const [properties, setProperties] = useState<Property[]>([]);
    const [favourites, setFavourites] = useState<Favourite[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        const updateUser = () => {
            const token = localStorage.getItem("token");
            if (token) {
                const payload = JSON.parse(atob(token.split(".")[1]));
                setUser({ name: payload.name, role: payload.role });
            } else {
                navigate("/");
            }
        };
        const fetchFavourites = async () => {
            const token = localStorage.getItem("token");
            if (token) {
                try {
                    const res = await API.get<Favourite[]>("/favourites");
                    setFavourites(res.data);
                } catch (err) {
                    console.log(err);
                }
            }
        };
        const fetchProperties = async () => {
            try {
                const res = await API.get<Property[]>("/properties");
                setProperties(res.data);
            } catch (err) {
                console.log(err);
            }
        };
        updateUser();
        fetchProperties();
        fetchFavourites();
    }, [navigate]);

    const handleAddFavourite = async (property: Property) => {
        if (favourites.some(f => f.propertyName === property.name)) return;

        try {
            const res = await API.post<{ message: string; favourite: Favourite }>("/favourites", {
                propertyName: property.name,
            });
            setFavourites((prev) => [...prev, res.data.favourite]);
        } catch (err) {
            console.log(err);
        }
    };

    const handleRemoveFavourite = async (favouriteId: string) => {
        try {
            await API.delete(`/favourites/${favouriteId}`);
            setFavourites((prev) => prev.filter(f => f._id !== favouriteId));
        } catch (err) {
            console.log(err);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500/30">
            <nav className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/70 border-b border-white/5 shadow-sm">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-linear-to-tr from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                        </div>
                        <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-linear-to-r from-indigo-400 to-purple-400">
                            LuxeEstates
                        </span>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="max-sm:hidden flex flex-col items-end">
                            <span className="text-sm font-medium text-slate-200">{user.name}</span>
                            <span className="text-[10px] text-indigo-400 uppercase tracking-widest font-bold">{user.role}</span>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="px-5 py-2.5 text-sm font-medium bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all duration-300 ease-out focus:ring-2 focus:ring-indigo-500/50"
                        >
                            Log out
                        </button>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-6 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    <div className="lg:col-span-2 space-y-8">
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight text-white mb-2">Featured Properties</h2>
                            <p className="text-slate-400">Discover premium real estate tailored to your lifestyle.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {properties.length === 0 ? (
                                <p className="text-slate-400">Loading properties...</p>
                            ) : (
                                properties.map((p) => (
                                    <PropertyCard
                                        key={p._id}
                                        property={p}
                                        onAdd={handleAddFavourite}
                                        isFavourite={favourites.some(f => f.propertyName === p.name)}
                                    />
                                ))
                            )}
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-slate-900/50 border border-white/5 rounded-3xl p-6 backdrop-blur-xl lg:sticky lg:top-28 shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl z-0"></div>
                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-2.5 bg-pink-500/10 text-pink-400 rounded-2xl border border-pink-500/20">
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>
                                    </div>
                                    <h3 className="text-xl font-bold text-white tracking-wide">Your Favourites</h3>
                                </div>

                                {favourites.length === 0 ? (
                                    <div className="text-center py-12 px-4 rounded-2xl bg-slate-950/50 border border-dashed border-white/10">
                                        <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-4 border border-white/5">
                                            <svg className="w-5 h-5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                                        </div>
                                        <p className="text-slate-400 text-sm leading-relaxed">No favourites yet.<br />Start exploring and save your dream homes!</p>
                                    </div>
                                ) : (
                                    <ul className="space-y-3">
                                        {favourites.map((f) => {
                                            const propDetails = properties.find(p => p.name === f.propertyName);
                                            return (
                                                <li key={f._id} className="group relative flex items-center gap-4 p-3 rounded-2xl bg-slate-950/40 hover:bg-slate-800/80 border border-white/5 transition-all duration-300 cursor-pointer overflow-hidden">
                                                    <div className="absolute inset-0 bg-linear-to-r from-indigo-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-indigo-500/10 group-hover:to-pink-500/10 transition-all duration-500 opacity-0 group-hover:opacity-100 z-0" />
                                                    {propDetails && (
                                                        <div className="relative w-14 h-14 rounded-xl overflow-hidden z-10 shadow-md">
                                                            <img src={propDetails.image} alt={f.propertyName} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                                        </div>
                                                    )}
                                                    <div className="flex-1 z-10">
                                                        <h4 className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors">
                                                            {f.propertyName}
                                                        </h4>
                                                        {propDetails?.location && <p className="text-[11px] text-slate-500 mt-1 uppercase tracking-wider font-semibold">{propDetails.location}</p>}
                                                    </div>
                                                    <button 
                                                        onClick={() => handleRemoveFavourite(f._id)}
                                                        className="z-10 p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
                                                        title="Remove from favourites"
                                                    >
                                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                                                    </button>
                                                </li>
                                            )
                                        })}
                                    </ul>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;