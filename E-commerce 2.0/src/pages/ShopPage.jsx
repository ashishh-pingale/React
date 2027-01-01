import ProductCard from '../components/ProductCard'
import ProductSkeleton from '../components/ProductSkeleton'
import { getProductsDataApi } from '../api/productApi'
import { useQuery } from '@tanstack/react-query'
import { useProductApi } from '../hooks/ProductsHook'

const ShopPage = () => {

    let {isPending , data , error} = useProductApi()
    if(error) return <h1>{error.message}</h1>

    return (
        <div>
            <h1>This is shop</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

                {isPending ? (
                    Array.from({ length: 8 }).map((_, index) => (
                        <ProductSkeleton key={index} />
                    ))
                ) : (
                    data.map((item) => (
                        <ProductCard
                            key={item.id}
                            product={item}
                        
                        />
                    ))
                )}

            </div>
        </div>
    )
}

export default ShopPage