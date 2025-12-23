import React, { useState,useContext } from 'react'

import {assets} from '../assets/assets'

import { useNavigate,NavLink,Link } from 'react-router-dom'

import { ShopContext } from '../context/ShopContext.jsx'

const Navbar = () => {
  
  const [visible,setVisible]=useState(false) 
  const {setShowSearch,getCartCount,navigate,token,setToken,setCartItems}=useContext(ShopContext)

  const logout=()=>{
      navigate('/login')
      localStorage.removeItem('token')
      setToken('')
      setCartItems({})
      
  }
  return (
        <div className='flex items-center justify-between py-5 font-medium'>

            <img onClick={() => navigate('/')} src={assets.logo} alt="" className='w-36' />

            <ul className='hidden sm:flex gap-5 text-sm text-gray-700'>
              <NavLink to='/' className="flex flex-col items-center gap-1">
                <p>HOME</p>
                <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden'/>

              </NavLink>

              <NavLink to='/collection' className="flex flex-col items-center gap-1">
                <p>COLLECTION</p>
                <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden'/>

              </NavLink>


              <NavLink to='/about' className="flex flex-col items-center gap-1">
                <p>ABOUT</p>
                <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />

              </NavLink>

              <NavLink to='/contact' className="flex flex-col items-center gap-1">
                <p>CONTACT</p>
                <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />

              </NavLink>
                 
            </ul>

            <div className='flex gap-6 items-center'>
                <img src={assets.search_icon} alt="search" className='w-5 cursor-pointer' onClick={()=>setShowSearch(true)}/>

                {/* dropdown menu */}

                {
                  token && 
                  <div className='group relative'>
                    <img onClick={()=>token? null: navigate('/login')} src={assets.profile_icon} alt="" className='w-5 cursor-pointer' />
                    <div className='group-hover:block hidden absolute dropdown-menu right-0 pt-4'>

                      <div className='flex flex-col gap-2 w-36 py-3 bg-slate-100 text-blue-400'>
                        <p className='cursor-pointer hover:text-black'>My Profile</p>
                        <p onClick={()=>navigate('/orders')}className='cursor-pointer hover:text-black'>Orders</p>
                        <p onClick={logout}className='cursor-pointer hover:text-black'>Logout</p>
                      </div>

                    </div>
                </div>
                }
                

                <Link to="/cart" className="relative">
                    <img src={assets.cart_icon} alt="cart" className='w-5 min-w-5' />
                    <p className='absolute -top-2 -right-2 bg-blue-400 text-white rounded-full text-xs w-4 h-4 flex items-center justify-center'>{getCartCount()}</p>
                </Link>

                <img onClick={()=>setVisible(true)} src={assets.menu_icon} alt="menu" className='w-5 cursor-pointer sm:hidden' /> 
            </div>
             {/* Side bar menu for small screen */}

             <div className={`absolute top-0 right-0 overflow-hidden bg-white transition-all ${visible ? 'w-full': 'w-0'}`}>
                <div className='flex flex-col text-gray-600'>
                  <div onClick={()=>setVisible(false)} className='flex items-center gap-4 p-3 cursor-pointer'>
                     <img className="h-4 rotate-180" src={assets.dropdown_icon} alt="" />
                     <p>Back</p>
                  </div>
                  
                  <NavLink onClick={()=>setVisible(false)} to='/' className="py-2 pl-6 border border-gray-200">HOME</NavLink>
                  <NavLink onClick={()=>setVisible(false)} to='/about' className="py-2 pl-6 border border-gray-200">ABOUT</NavLink>
                  <NavLink onClick={()=>setVisible(false)} to='/collection' className="py-2 pl-6 border  border-gray-200">COLLECTION</NavLink>
                  <NavLink onClick={()=>setVisible(false)} to='/contact' className="py-2 pl-6 border  border-gray-200">CONTACT</NavLink>
                  
                </div>
             </div>
        </div>
  )
}

export default Navbar