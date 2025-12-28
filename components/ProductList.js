function ProductList({ filterType, limit, onlyDiscounted, title: customTitle, icon: customIcon }) {
    const products = window.PRODUCTS_DATA || [];
    
    // Base filter
    let displayProducts = products;

    // Filter by type if provided
    if (filterType) {
        displayProducts = displayProducts.filter(p => p.type === filterType);
    }

    // Filter by discount if requested
    if (onlyDiscounted) {
        displayProducts = displayProducts.filter(p => p.hasDiscount);
    }

    // Limit number of products if provided
    if (limit) {
        displayProducts = displayProducts.slice(0, limit);
    }

    // Dynamic Title Logic
    let title = customTitle || 'محصولات ویژه';
    let icon = customIcon || 'icon-gamepad-2';

    if (!customTitle) {
        if (onlyDiscounted && !filterType) {
            title = 'پیشنهادات شگفت‌انگیز';
            icon = 'icon-percent';
        } else if (filterType === 'cp') {
            title = 'محصولات کالاف دیوتی';
            icon = 'icon-crosshair';
        } else if (filterType === 'gem') {
            title = 'محصولات فری فایر';
            icon = 'icon-flame';
        }
    }

    // If no products found (e.g. no discounts), return null or empty
    if (displayProducts.length === 0) return null;

    return (
        <section id={onlyDiscounted ? "offers" : "products"} className="py-20 container mx-auto px-4" data-name="product-list" data-file="components/ProductList.js">
            <div className="flex items-center justify-between mb-12">
                <div>
                    <h2 className="text-3xl font-bold mb-2 flex items-center gap-2">
                        <div className={`${icon} text-[var(--primary-color)]`}></div>
                        {title}
                    </h2>
                    <p className="text-gray-400">
                        {onlyDiscounted ? 'تخفیف‌های ویژه برای مدت محدود' : 'بهترین قیمت‌ها و سریع‌ترین واریز در ایران'}
                    </p>
                </div>
                
                {limit && (
                    <a href={filterType === 'cp' ? 'cod.html' : filterType === 'gem' ? 'freefire.html' : 'index.html'} className="text-[var(--primary-color)] hover:text-white transition-colors flex items-center gap-1">
                        مشاهده همه
                        <span className="icon-arrow-left"></span>
                    </a>
                )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {displayProducts.map(product => (
                    <ProductCard 
                        key={product.id} 
                        {...product} 
                    />
                ))}
            </div>
        </section>
    );
}