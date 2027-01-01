import ProductCard from '../components/ProductCard'
import ProductSkeleton from '../components/ProductSkeleton'
import { getProductsDataApi } from '../api/productApi'
import { useQuery } from '@tanstack/react-query'
import { useProductApi } from '../hooks/ProductsHook'
import FilterBar from '../components/FilterBar'

const ShopPage = () => {
    let { isPending, error, filteredProducts, FilterProducts } = useProductApi()

    if (error) return <h1>{error.message}</h1>

    return (
        <div>
            <FilterBar FilterProducts={FilterProducts} />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-4">

                {isPending ? (
                    Array.from({ length: 8 }).map((_, index) => (
                        <ProductSkeleton key={index} />
                    ))
                ) : (
                    filteredProducts?.map((item) => (
                        <ProductCard key={item.id} product={item} />
                    ))
                )}

            </div>
        </div>
    )
}

export default ShopPage