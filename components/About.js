function About() {
    return (
        <section id="about" className="py-20 bg-slate-800/30" data-name="about" data-file="components/About.js">
            <div className="container mx-auto px-4">
                <div className="glass-panel p-8 md:p-12 rounded-3xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-[var(--primary-color)] to-transparent"></div>
                    
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold mb-6 text-white">درباره تندر شاپ</h2>
                            <p className="text-gray-300 leading-8 mb-6 text-justify">
                                تندر شاپ با هدف ارائه خدمات پرسرعت و ارزان به گیمرهای حرفه‌ای تاسیس شده است. 
                                ما معتقدیم که کیفیت بالا نباید گران باشد. در تندر شاپ، شما می‌توانید جم فری فایر و سی‌پی کالاف دیوتی را با بهترین قیمت و سریع‌ترین واریز دریافت کنید.
                            </p>
                            
                            <div className="grid grid-cols-2 gap-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-yellow-400/20 flex items-center justify-center text-yellow-400">
                                        <div className="icon-shield-check"></div>
                                    </div>
                                    <span className="font-bold">امنیت بالا</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-yellow-400/20 flex items-center justify-center text-yellow-400">
                                        <div className="icon-zap"></div>
                                    </div>
                                    <span className="font-bold">واریز فوری</span>
                                </div>
                            </div>
                        </div>
                        
                        <div className="relative">
                            <div className="absolute -inset-4 bg-[var(--primary-color)]/20 rounded-full blur-3xl"></div>
                            <img 
                                src="https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=800&auto=format&fit=crop" 
                                alt="Gaming Setup" 
                                className="relative rounded-2xl shadow-2xl border border-white/10"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}