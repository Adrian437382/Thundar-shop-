function GameSelector() {
    return (
        <section className="py-12 container mx-auto px-4" data-name="game-selector" data-file="components/GameSelector.js">
            <h2 className="text-3xl font-bold mb-8 text-center">انتخاب بازی</h2>
            <div className="grid md:grid-cols-2 gap-6">
                {/* Call of Duty Card */}
                <a href="cod.html" className="group relative h-64 rounded-3xl overflow-hidden cursor-pointer border border-white/10 shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10"></div>
                    <img 
                        src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop" 
                        alt="Call of Duty" 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-8 z-20 flex items-center justify-between">
                        <div>
                            <h3 className="text-3xl font-black italic text-white mb-2">CALL OF DUTY</h3>
                            <p className="text-blue-400 font-bold flex items-center gap-2">
                                <span className="icon-crosshair"></span>
                                خرید سی‌پی موبایل
                            </p>
                        </div>
                        <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center group-hover:translate-x-[-10px] transition-transform">
                            <span className="icon-arrow-left text-white text-xl"></span>
                        </div>
                    </div>
                </a>

                {/* Free Fire Card */}
                <a href="freefire.html" className="group relative h-64 rounded-3xl overflow-hidden cursor-pointer border border-white/10 shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10"></div>
                    <img 
                        src="https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=800&auto=format&fit=crop" 
                        alt="Free Fire" 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-8 z-20 flex items-center justify-between">
                        <div>
                            <h3 className="text-3xl font-black italic text-white mb-2">FREE FIRE</h3>
                            <p className="text-orange-400 font-bold flex items-center gap-2">
                                <span className="icon-flame"></span>
                                خرید جم فری فایر
                            </p>
                        </div>
                        <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center group-hover:translate-x-[-10px] transition-transform">
                            <span className="icon-arrow-left text-white text-xl"></span>
                        </div>
                    </div>
                </a>
            </div>
        </section>
    );
}