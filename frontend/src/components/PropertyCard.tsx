import React from "react";

interface Property {
    _id: string;
    name: string;
    image?: string;
    price?: string;
    location?: string;
}

interface Props {
    property: Property;
    onAdd: (property: Property) => void;
    isFavourite?: boolean;
}

const PropertyCard: React.FC<Props> = ({ property, onAdd, isFavourite }) => {
    return (
        <div className="group flex flex-col bg-slate-900 border border-white/5 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500 ease-out transform hover:-translate-y-1">
            <div className="relative h-56 overflow-hidden bg-slate-800">
                {property.image ? (
                    <img 
                        src={property.image} 
                        alt={property.name} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-600">No Image</div>
                )}
                <div className="absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-950/20 to-transparent"></div>
                
                {property.price && (
                    <div className="absolute top-4 right-4 p-2 bg-slate-950/60 backdrop-blur-md rounded-2xl border border-white/10">
                        <span className="text-sm font-bold text-white tracking-wide">{property.price}</span>
                    </div>
                )}
                
                <button
                    onClick={() => onAdd(property)}
                    disabled={isFavourite}
                    className={`absolute bottom-4 right-4 p-3 rounded-full backdrop-blur-md transition-all duration-300 shadow-lg ${
                        isFavourite 
                        ? "bg-pink-500 text-white cursor-default shadow-pink-500/40" 
                        : "bg-white/10 text-slate-300 hover:bg-pink-500 hover:text-white hover:scale-110 hover:shadow-pink-500/40 border border-white/10 hover:border-pink-400"
                    }`}
                    title={isFavourite ? "Added to favourites" : "Add to favourites"}
                >
                    <svg className="w-5 h-5" fill={isFavourite ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={isFavourite ? 0 : 2}><path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
                </button>
            </div>
            
            <div className="p-6 relative">
                <h3 className="text-xl font-bold text-white mb-1">{property.name}</h3>
                <div className="flex items-center text-slate-400 mt-2">
                    <svg className="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                    <span className="text-sm">{property.location || "Location not specified"}</span>
                </div>
            </div>
        </div>
    );
};

export default PropertyCard;