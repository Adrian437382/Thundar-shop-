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
            <p className="text-gray-400 mb-4">متاسفانه مشکلی پیش آمده. لطفا صفحه را رفرش کنید.</p>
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

function App() {
  const [isAuthOpen, setIsAuthOpen] = React.useState(false);
  return (
    <div className="min-h-screen flex flex-col" data-name="app" data-file="app.js">
        <Header onOpenAuth={() => setIsAuthOpen(true)} />
        
        <main className="flex-grow">
            <Hero />
            
            <GameSelector />
            
            {/* CP Section - Top - Discounted */}
            <div className="relative border-t border-white/5 bg-gradient-to-b from-slate-900 to-blue-900/10">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
                <ProductList 
                    filterType="cp" 
                    limit={3} 
                    onlyDiscounted={true}
                    title="پیشنهادات ویژه کالاف دیوتی"
                    icon="icon-crosshair"
                />
            </div>
            
            {/* Gem Section - Bottom - Discounted */}
            <div className="relative border-t border-white/5 bg-gradient-to-b from-slate-900 to-orange-900/10">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-500/50 to-transparent"></div>
                <ProductList 
                    filterType="gem" 
                    limit={3} 
                    onlyDiscounted={true}
                    title="پیشنهادات ویژه فری فایر"
                    icon="icon-flame"
                />
            </div>

            <About />
        </main>

        <Footer />

        <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);