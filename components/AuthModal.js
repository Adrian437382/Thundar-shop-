function AuthModal({ isOpen, onClose }) {
    const [isLogin, setIsLogin] = React.useState(true);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" data-name="auth-modal" data-file="components/AuthModal.js">
            <div className="glass-panel w-full max-w-md p-8 rounded-2xl relative animate-[fadeIn_0.3s_ease-out]">
                <button 
                    onClick={onClose} 
                    className="absolute top-4 left-4 text-gray-400 hover:text-white transition-colors"
                >
                    <div className="icon-x text-2xl"></div>
                </button>

                <h2 className="text-2xl font-bold text-center mb-8 text-white">
                    {isLogin ? 'ورود به تندر شاپ' : 'ساخت اکانت جدید'}
                </h2>

                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                    {!isLogin && (
                        <div>
                            <label className="block text-sm text-gray-400 mb-1">نام کاربری</label>
                            <input type="text" className="input-field" placeholder="نام کاربری خود را وارد کنید" />
                        </div>
                    )}
                    
                    <div>
                        <label className="block text-sm text-gray-400 mb-1">شماره موبایل</label>
                        <input type="tel" className="input-field" placeholder="09xxxxxxxxx" />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-400 mb-1">رمز عبور</label>
                        <input type="password" className="input-field" placeholder="********" />
                    </div>

                    <button className="btn-primary w-full mt-4">
                        {isLogin ? 'ورود به حساب' : 'ثبت نام'}
                    </button>
                </form>

                <div className="mt-6 text-center text-sm text-gray-400">
                    {isLogin ? 'حساب کاربری ندارید؟' : 'قبلاً ثبت نام کرده‌اید؟'}
                    <button 
                        onClick={() => setIsLogin(!isLogin)} 
                        className="text-[var(--primary-color)] hover:underline mr-2 font-bold"
                    >
                        {isLogin ? 'ساخت اکانت' : 'ورود'}
                    </button>
                </div>
            </div>
        </div>
    );
}