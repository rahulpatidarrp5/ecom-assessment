
import axios from "axios";

const API = 'https://fakestoreapi.com';

export const getProducts = async ()=>{
    const res = await axios.get(`${API}/products`)
    return res.data
}


export const getCategories = async ()=>{
    const res = await axios.get(`${API}/products/categories`)
    return res.data
}








// Get all products: https://fakestoreapi.com/products 

// Get all categories: https://fakestoreapi.com/products/categories 