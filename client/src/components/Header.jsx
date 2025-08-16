import React from 'react'
import logo from "../assets/logo.png"
import Search from './Search'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { FaRegUserCircle } from "react-icons/fa";
import useMobile from '../hooks/useMobile';
import { FaShoppingCart } from "react-icons/fa";

const Header = () => {
  const [isMobile] = useMobile();
  const location = useLocation();
  const isSearchPage = location.pathname === '/search' 
  const navigate = useNavigate()
  const redirectToLoginPage = () => {
       navigate("/login")
  }

  return (
    <header className=' h-24 lg:h-20 lg:shadow-md sticky top-0 flex flex-col justify-center gap-1 bg-white'>
       {
         !(isSearchPage && isMobile) && (
          <div className='container mx-auto flex items-center px-4 justify-between'> 
                {/* logo */}
              <div className='h-full'>
                <Link to={"/"} className= 'h-full flex justify-center items-center'>
                  <img src={logo}
                      width={170}
                      height={60}
                      alt='logo'
                      className='hidden lg:block'
                  />
                  <img src={logo}
                      width={120}
                      height={40}
                      alt='logo'
                      className='lg:hidden'
                  />
                </Link>
              </div>

                {/* Search */}
                <div className='hidden lg:block'>
                  <Search/>
                </div>

                {/* login and myCart */}
                <div >
                  {/* this user icon is displayed in only mobile version*/}
                    <button className='text-neutral-600 lg:hidden'>
                      <FaRegUserCircle size={28}/>
                    </button>

                   {/* this is for the desktop part */}
                  <div className='hidden lg:flex items-center gap-6'>

                       <button onClick={redirectToLoginPage} className='text-lg px-2 cursor-pointer'> Login </button>

                       <button className='flex items-center gap-2 bg-emerald-800 hover:bg-green-700 cursor-pointer  px-3 py-3 rounded-2xl text-white opacity-87'>
                            {/* add to cart icons */}
                            <div className='animate-bounce'>
                              <FaShoppingCart size={26} />
                            </div>

                            <div className='semibold'>
                                <p>Cart</p>     
                            </div>

                       </button>
                  </div>

                </div>
          </div>
         )
       }

      <div className='container mx-auto px-2 lg:hidden'>
        <Search/>
      </div>
    </header>
  )
}

export default Header