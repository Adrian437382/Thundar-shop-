// Important: DO NOT remove this `ErrorBoundary` component.
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">خطایی رخ داده است</h1>
            <button
              onClick={() => window.location.reload()}
              className="bg-yellow-400 text-black px-4 py-2 rounded font-bold"
            >
              بارگذاری مجدد
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function CategoryApp() {
  const [isAuthOpen, setIsAuthOpen] = React.useState(false);
  
  // Read category from window global set in HTML
  const filterType = window.CATEGORY_TYPE || null;
  const pageTitle = window.PAGE_TITLE || 'محصولات';
  const pageDescription = window.PAGE_DESCRIPTION || 'لیست کامل محصولات';
  const bgImage = window.BG_IMAGE || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop';

  return (
    <div className="min-h-screen flex flex-col" data-name="category-app" data-file="category-app.js">
        <Header onOpenAuth={() => setIsAuthOpen(true)} />
        
        <main className="flex-grow pt-20">
            {/* Mini Hero for Category */}
            <div className="relative h-[300px] flex items-center justify-center overflow-hidden mb-10">
                <div className="absolute inset-0 z-0">
                    <img src={bgImage} alt="Background" className="w-full h-full object-cover opacity-30" />
                    <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-dark)] via-transparent to-[var(--bg-dark)]"></div>
                </div>
                <div className="relative z-10 text-center px-4">
                    <h1 className="text-4xl md:text-5xl font-black mb-4">{pageTitle}</h1>
                    <p className="text-gray-300 text-lg">{pageDescription}</p>
                </div>
            </div>

            <ProductList filterType={filterType} />
        </main>

        <Footer />

        <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <CategoryApp />
  </ErrorBoundary>
);