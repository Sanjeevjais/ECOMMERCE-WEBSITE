import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets'
import ProductItem from '../components/ProductItem.jsx'
import Title from '../components/Title.jsx'
const Collection = () => {
  const {products, search,showSearch} = useContext(ShopContext)
  const [showFilter, setShowFilter] = useState(false)

  const [filterProducts, setFilterProducts] = useState([])

  const [category,setCategory]=useState([])
  const [subcategory,setSubcategory]=useState([]) 

  const [sortType,setSortType]=useState('relevent')

  const toggleCategory=(e)=>{
        
          if(category.includes(e.target.value)){
              const newCategory=category.filter((item)=>item!==e.target.value)
              setCategory(newCategory)
          } 
          else{
              setCategory([...category,e.target.value])
          }
  }

  const toggleSubcategory=(e)=>{
      
      if(subcategory.includes(e.target.value)){
         
          const newSubcategory=subcategory.filter((item)=>item!=e.target.value)
          setSubcategory(newSubcategory)
      }
      else{
          setSubcategory([...subcategory,e.target.value])
      }
  }

  const applyFilters=()=>{
      let productCopy=products.slice()

      if(showSearch && search.length >0){
          productCopy=productCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
      }

      if(category.length>0){
        productCopy=productCopy.filter(item => category.includes(item.category))
      }

      if(subcategory.length > 0){
         productCopy=productCopy.filter(item =>subcategory.includes(item.subcategory))
      }

      setFilterProducts(productCopy)
  }

  const sortProduct=()=>{
       
         let fpCopy = filterProducts.slice()

         switch(sortType){
               
             case 'low-high':
                setFilterProducts(fpCopy.sort((a,b)=> a.price-b.price))
                break
             
             case 'high-low':
               setFilterProducts(fpCopy.sort((a,b)=>b.price-a.price))
               break
            
            case 'default':
              applyFilters()
            break
         }
  }
  useEffect(()=>{
        sortProduct()
  },[sortType])

  useEffect(()=>{
       applyFilters()
  },[category,subcategory,search,showSearch,products])
  
  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>
         {/* Fileters options */}
         
         <div className='min-w-60'>
           <p onClick={() => setShowFilter(!showFilter)} className='my-2 flex items-center cursor-pointer gap-2'>FILTERS
            <img className={`h-3 sm:hidden ${showFilter ?'rotate-90':''}`} src={assets.dropdown_icon} alt="" />
           </p>

          {/* Category Filters */}

           <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>

            <p className='mb-3 text-sm font-medium'>CATEGORIES</p>

            <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
               <p className='flex gap-2'>
                 <input type="checkbox" className='w-3' value={'Men'} onChange={toggleCategory}/>Men
               </p>

               <p className='flex gap-2'>
                 <input type="checkbox" className='w-3' value={'Women'} onChange={toggleCategory}/>Women
               </p>

                <p className='flex gap-2'>
                 <input type="checkbox" className='w-3' value={'Kids'} onChange={toggleCategory}/>Kids
               </p>
            </div>
           </div>

            {/* Subcategories filters*/}

          <div className={`border border-gray-300 pl-5 py-3 mt-5 ${showFilter ? '' : 'hidden'} sm:block`}>

            <p className='mb-3 text-sm font-medium'>TYPE</p>

             <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
               <p className='flex gap-2'>
                 <input type="checkbox" className='w-3' value={'Topwear'} onChange={toggleSubcategory}/>Topwear
               </p>

               <p className='flex gap-2'>
                 <input type="checkbox" className='w-3' value={'Bottomwear'} onChange={toggleSubcategory}/>Bottomwear
               </p>

                <p className='flex gap-2'>
                 <input type="checkbox" className='w-3' value={'Winterwear'} onChange={toggleSubcategory}/>Winterwear
               </p>
              </div>
          </div>
         </div>

          {/* Products display */}

        <div className='flex-1'>
           <div className='flex justify-between text-base sm:text-2xl mb-4'>
             <Title text1={'ALL'} text2={'COLLECTIONS'} />

             {/* Product Sort */}

             <select onChange={(e)=>setSortType(e.target.value)} className='border-2 border-gray-300 text-sm px-2'>
               <option value="relavant">Sort by: relevent</option>
               <option value="low-high">Sort by: Low to High</option>
               <option value="high-low">Sort by: High to Low</option>
             </select>
           </div>

           {/* Map Products */}

          <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
              {
                filterProducts.map((item,index)=>(
                  <ProductItem key={index} name={item.name} id={item._id} price={item.price} image={item.image}/>
                ))
              }
          </div>
        </div>

    </div>
  )
}

export default Collection