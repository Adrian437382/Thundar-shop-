function Hero() {
    return (
        <section id="home" className="relative min-h-[80vh] flex items-center pt-20 overflow-hidden" data-name="hero" data-file="components/Hero.js">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop" 
                    alt="Gaming Background" 
                    className="w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-dark)] via-[var(--bg-dark)]/80 to-transparent"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10 text-center">
                <div className="inline-block px-4 py-1 rounded-full bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 mb-6 backdrop-blur-sm">
                    <span className="text-sm font-bold">⚡ سریع‌ترین و مطمئن‌ترین فروشگاه گیمینگ</span>
                </div>
                
                <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
                    قدرت رو توی <span className="text-[var(--primary-color)]">بازیت</span><br/>
                     احساس کن
                </h1>
                
                <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
                    خرید جم فری فایر و سی‌پی کالاف دیوتی موبایل با تحویل فوری.
                    ارزان‌ترین قیمت‌ها و تخفیف‌های ویژه برای گیمرهای حرفه‌ای!
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a href="#products" className="btn-primary min-w-[180px]">
                        <div className="icon-shopping-cart text-xl"></div>
                        شروع خرید
                    </a>
                    <a href="#about" className="px-6 py-2 rounded-lg border border-white/20 hover:bg-white/10 transition-all min-w-[180px] flex items-center justify-center gap-2">
                        <div className="icon-info text-xl"></div>
                        اطلاعات بیشتر
                    </a>
                </div>
            </div>
        </section>
    );
}