import React from "react";
import ProductCard from "./ProductCard";

const ProductGrid= ({products}) =>{
return(
   <div className="grid">
    {products.map((item)=>(
     <ProductCard 
     key={item.id}
     products={item}/>
    ))}
   </div> 
)
}

export default ProductGrid;