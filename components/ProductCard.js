function ProductCard({ id, title, price, type, icon, hasDiscount }) {
    const accentColor = type === 'cp' ? 'text-blue-400' : 'text-orange-400';
    const bgGradient = type === 'cp' ? 'from-blue-500/20 to-blue-900/5' : 'from-orange-500/20 to-orange-900/5';
    const iconColor = type === 'cp' ? 'text-blue-400' : 'text-orange-400';
    
    // Simulate an old price only if discount exists
    const oldPrice = hasDiscount ? Math.round(price * 1.2) : null;

    return (
        <div className="glass-panel rounded-2xl p-6 group hover:translate-y-[-5px] transition-transform duration-300 relative overflow-hidden" data-name="product-card" data-file="components/ProductCard.js">
            <div className={`absolute inset-0 bg-gradient-to-br ${bgGradient} opacity-50`}></div>
            
            {/* Discount Badge */}
            {hasDiscount && (
                <div className="absolute top-0 left-0 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-br-xl z-20 animate-pulse">
                    فروش ویژه
                </div>
            )}

            <div className="relative z-10 flex flex-col items-center text-center">
                <div className={`w-24 h-24 rounded-full bg-slate-900/50 border border-white/10 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(0,0,0,0.3)] group-hover:scale-110 transition-transform duration-300`}>
                    <div className={`${icon} text-5xl ${iconColor}`}></div>
                </div>

                <div className="absolute top-0 right-0 px-3 py-1 rounded-bl-xl bg-black/40 backdrop-blur-sm text-xs font-bold border-l border-b border-white/10 text-gray-300">
                    تحویل فوری
                </div>
                
                <h3 className="text-xl font-bold mb-4 min-h-[3.5rem] flex items-center justify-center">{title}</h3>
                
                <div className="mb-6 flex flex-col items-center">
                    {hasDiscount && (
                        <span className="text-gray-500 line-through text-sm mb-1">{oldPrice.toLocaleString()} تومان</span>
                    )}
                    <span className={`text-[var(--primary-color)] font-black text-2xl drop-shadow-sm ${!hasDiscount ? 'mt-6' : ''}`}>
                        {price.toLocaleString()} تومان
                    </span>
                </div>
                
                <a 
                    href={`product.html?id=${id}`}
                    className="w-full btn-secondary mt-auto group-hover:bg-violet-600 shadow-lg shadow-violet-900/20"
                >
                    <div className="icon-eye text-lg"></div>
                    مشاهده و خرید
                </a>
            </div>
        </div>
    );
}