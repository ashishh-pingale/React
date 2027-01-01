import { useProductApi } from "../hooks/ProductsHook"

const FilterBar = ({FilterProducts}) => {

   
    return (
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 bg-white rounded-xl shadow-sm border border-gray-200">

            {/* Search */}
            <div className="w-full md:flex-1 flex gap-2">
                <input
                onChange={(e) => FilterProducts(e.target.value)}
                    type="text"
                    placeholder="Search products..."
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 outline-none focus:border-gray-400"
                />

                <button className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors">
                    Search
                </button>
            </div>

            {/* Category */}
            <div className="w-full md:w-64">
                <select
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white outline-none focus:border-gray-400 capitalize"
                >
                    <option value="">All Categories</option>
                    <option value="beauty">Beauty</option>
                    <option value="fragrances">Fragrances</option>
                    <option value="furniture">Furniture</option>
                    <option value="groceries">Groceries</option>
                    <option value="home-decoration">Home Decoration</option>
                    <option value="kitchen-accessories">Kitchen Accessories</option>
                    <option value="laptops">Laptops</option>
                    <option value="mens-shirts">Men's Shirts</option>
                    <option value="mens-shoes">Men's Shoes</option>
                    <option value="mens-watches">Men's Watches</option>
                    <option value="mobile-accessories">Mobile Accessories</option>
                    <option value="motorcycle">Motorcycle</option>
                    <option value="skin-care">Skin Care</option>
                    <option value="smartphones">Smartphones</option>
                    <option value="sports-accessories">Sports Accessories</option>
                    <option value="sunglasses">Sunglasses</option>
                    <option value="tablets">Tablets</option>
                    <option value="tops">Tops</option>
                    <option value="vehicle">Vehicle</option>
                    <option value="womens-bags">Women's Bags</option>
                    <option value="womens-dresses">Women's Dresses</option>
                    <option value="womens-jewellery">Women's Jewellery</option>
                    <option value="womens-shoes">Women's Shoes</option>
                    <option value="womens-watches">Women's Watches</option>
                </select>
            </div>

            {/* Sort */}
            <div className="w-full md:w-52">
                <select className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white outline-none focus:border-gray-400">
                    <option value="">Sort By</option>
                    <option value="low-high">Price: Low to High</option>
                    <option value="high-low">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                </select>
            </div>

        </div>
    )
}

export default FilterBar
