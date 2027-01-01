import { useQuery } from "@tanstack/react-query"
import { getProductsDataApi } from "../api/productApi"
import { useEffect, useState } from "react"

export const useProductApi = () => {

    const [filteredProducts, setFilteredProducts] = useState([])

    let { data, isPending, error } = useQuery({
        queryKey: ['products'],
        queryFn: getProductsDataApi,
        staleTime: Infinity
    })

    useEffect(() => {
        setFilteredProducts(data)
    }, [data])


    let FilterProducts = (searchParms) => {
        if (!data) return

        let filteredData = data.filter((val) =>
            val.title.toLowerCase().includes(searchParms.toLowerCase())
        )

        setFilteredProducts(filteredData)
    }
    return {
        data,
        isPending,
        error,
        FilterProducts,
        filteredProducts
    }
}