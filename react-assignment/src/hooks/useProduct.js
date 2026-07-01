import React, { useEffect, useState } from "react";
import {getProducts, getCategories} from '../services/api'

export const useProducts = () =>{
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    useEffect(()=>{
      const fetchData = async() =>{
        const productData = await getProducts();
        const categoryData = await getCategories();


    setProducts(productData);
    setCategories(categoryData);
      }

      fetchData();

    },[])

return {products, categories}
}