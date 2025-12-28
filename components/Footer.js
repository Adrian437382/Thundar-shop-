function Footer() {
    return (
        <footer className="bg-black/50 border-t border-white/5 py-10 mt-10" data-name="footer" data-file="components/Footer.js">
            <div className="container mx-auto px-4 text-center">
                <div className="flex items-center justify-center gap-2 mb-6">
                    <div className="icon-zap text-[var(--primary-color)] text-2xl"></div>
                    <span className="text-2xl font-black text-white">تندر شاپ</span>
                </div>
                
                <p className="text-gray-500 text-sm mb-6">
                    تمامی حقوق در تندر شاپ محفوظ است © 2025
                </p>

                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                    <span className="text-gray-400 text-sm">طراحی و توسعه توسط:</span>
                    <span className="text-[var(--secondary-color)] font-bold">آدرین (Adrian)</span>
                </div>
            </div>
        </footer>
    );
}