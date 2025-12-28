function Header({ onOpenAuth }) {
    const isActive = (path) => window.location.pathname.includes(path);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 glass-panel border-b-0 border-b-white/10" data-name="header" data-file="components/Header.js">
            <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                <a href="index.html" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                    <div className="text-[var(--primary-color)]">
                        <div className="icon-zap text-3xl"></div>
                    </div>
                    <span className="text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-l from-yellow-400 to-yellow-200">
                        تندر شاپ
                    </span>
                </a>

                <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
                    <a href="index.html" className={`nav-link ${window.location.pathname.endsWith('index.html') || window.location.pathname === '/' ? 'text-[var(--primary-color)]' : ''}`}>خانه</a>
                    <a href="cod.html" className={`nav-link ${isActive('cod.html') ? 'text-[var(--primary-color)]' : ''}`}>کالاف دیوتی</a>
                    <a href="freefire.html" className={`nav-link ${isActive('freefire.html') ? 'text-[var(--primary-color)]' : ''}`}>فری فایر</a>
                    <a href="index.html#about" className="nav-link">درباره ما</a>
                </nav>

                <div className="flex items-center gap-4">
                    <button onClick={onOpenAuth} className="btn-secondary py-2 px-4 text-sm shadow-lg shadow-violet-900/50">
                        <div className="icon-user text-lg"></div>
                        <span>ورود / عضویت</span>
                    </button>
                </div>
            </div>
        </header>
    );
}