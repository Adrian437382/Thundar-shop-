function ProductDetail() {
    const [product, setProduct] = React.useState(null);
    const [loading, setLoading] = React.useState(true);
    const [isAuthOpen, setIsAuthOpen] = React.useState(false);

    React.useEffect(() => {
        // Get ID from URL
        const params = new URLSearchParams(window.location.search);
        const id = parseInt(params.get('id'));
        
        // Find product in shared data
        const found = window.PRODUCTS_DATA.find(p => p.id === id);
        
        if (found) {
            setProduct(found);
        }
        setLoading(false);
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="icon-loader-circle animate-spin text-4xl text-[var(--primary-color)]"></div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center text-center p-4">
                <h1 className="text-3xl font-bold mb-4 text-red-500">محصول یافت نشد!</h1>
                <a href="index.html" className="btn-secondary">بازگشت به خانه</a>
            </div>
        );
    }

    const iconColor = product.type === 'cp' ? 'text-blue-400' : 'text-orange-400';
    const bgGlow = product.type === 'cp' ? 'bg-blue-500' : 'bg-orange-500';

    return (
        <div className="min-h-screen flex flex-col" data-name="product-detail-page" data-file="product-app.js">
            <Header onOpenAuth={() => setIsAuthOpen(true)} />
            
            <main className="flex-grow container mx-auto px-4 pt-32 pb-20">
                <div className="glass-panel p-8 rounded-3xl max-w-4xl mx-auto relative overflow-hidden">
                    {/* Background decorative glow */}
                    <div className={`absolute top-0 right-0 w-64 h-64 ${bgGlow} opacity-10 blur-[80px] rounded-full`}></div>

                    <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
                        {/* Icon Side */}
                        <div className="flex justify-center">
                            <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-slate-900/50 border-2 border-white/10 flex items-center justify-center shadow-[0_0_50px_rgba(0,0,0,0.5)] animate-[pulse_3s_infinite]">
                                <div className={`${product.icon} text-8xl md:text-9xl ${iconColor}`}></div>
                            </div>
                        </div>

                        {/* Info Side */}
                        <div className="space-y-6">
                            <div className="inline-block px-3 py-1 rounded-lg bg-white/10 text-sm text-gray-300 mb-2">
                                کد محصول: {product.id}
                            </div>
                            
                            <h1 className="text-4xl md:text-5xl font-black">{product.title}</h1>
                            
                            <p className="text-gray-300 text-lg leading-relaxed">
                                {product.description}
                            </p>

                            <div className="bg-white/5 p-4 rounded-xl border border-white/10 flex items-center justify-between">
                                <span className="text-gray-400">قیمت نهایی:</span>
                                <span className="text-3xl font-black text-[var(--primary-color)]">{product.price.toLocaleString()} تومان</span>
                            </div>

                            <a 
                                href={`https://api.whatsapp.com/send?phone=989032141653&text=${encodeURIComponent(`سلام، من میخوام محصول ${product.title} رو بخرم.`)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary w-full shadow-[0_0_20px_rgba(250,204,21,0.3)] hover:shadow-[0_0_30px_rgba(250,204,21,0.5)] text-decoration-none"
                            >
                                <div className="icon-message-circle text-xl"></div>
                                خرید در واتساپ
                            </a>

                            <div className="grid grid-cols-2 gap-4 text-sm text-gray-400 mt-4">
                                <div className="flex items-center gap-2">
                                    <div className="icon-check text-green-400"></div>
                                    <span>تحویل کمتر از 10 دقیقه</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="icon-shield text-green-400"></div>
                                    <span>ضمانت بازگشت وجه</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />

            <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ProductDetail />);