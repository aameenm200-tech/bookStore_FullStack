import React, { useEffect, useState } from 'react'
import { FaInstagram, FaPowerOff } from "react-icons/fa";
import {  FaSquareXTwitter } from "react-icons/fa6";
import { FaFacebookSquare } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { CiUser } from "react-icons/ci";
import { FaBars } from "react-icons/fa";
import axiosInstance from '../../API/axiosInstance';

function Header() {
  const [toggle, setToggle] = useState(false)
  const [dp,setDp] = useState("")
  const [token,setToken] = useState("")
  const [dropdown,setDropdown] = useState(false)
  const [userId,setUserId] = useState("")


  useEffect(()=>{
if(sessionStorage.getItem("token") && sessionStorage.getItem("users")){
  const userToken = sessionStorage.getItem("token")
  const user = JSON.parse(sessionStorage.getItem("users"))
  setDp(user?.picture)
  setToken(userToken)
  setUserId(user?._id)
}
  },[token])

  

  return (
    <>
      {/* Header Top part */}

      <div className='grid grid-cols-3 p-2'>
        {/* logo */}
        <div className='flex items-center'>
          <img width={"100px"} height={"50px"} src="../public/logo.png" alt="logo" />
          <h1 className='text-2xl ms-3 font-bold md:hidden'>BOOK STORE</h1>
        </div>

        {/* title */}
        <div className='md:flex justify-center items-center hidden'>
          <h1 className='text-3xl font-bold'>BOOK STORE</h1>
        </div>
        {/* login */}
        <div className='md:flex items-center justify-end hidden text-2xl'>
          <FaInstagram />
          <FaSquareXTwitter className='mx-2' />
          <FaFacebookSquare />
          {!token ?
          
            <Link to={'/login'} className='flex justify-center items-center ms-5 border rounded px-3 py-2 hover:bg-black hover:text-white '> <CiUser className='me-2' />Login</Link>
            :
            
            <div>
              {/* profile icon */}
              <button onClick={()=>setDropdown(!dropdown)} className='shadow-sm rounded hover:bg-gray-100 ms-1 p-1 '>
                <img height={'40px'} width={'40px'} style={{borderRadius:'50%'}} src={dp==""?"https://img.magnific.com/free-vector/businessman-character-avatar-isolated_24877-60111.jpg":dp.startsWith("https://lh3.googleusercontent.com")?dp:`${axiosInstance.defaults.baseURL}/Uploads/${dp}`}  alt="profile" />
              </button> 
              {/* dropdown menu */}

              { dropdown &&
                <div className='bg-white absolute right-0 z-10 w-40 p-2 shadow rounded mt-2 ring-1 ring-black/10'>
                {/* profile Link */}
                <Link to={`/profile/${userId}`} className='flex items-center text-gray-600 text-sm px-3 py-2'><CiUser className='me-2'/>Profile</Link>
                {/* Logout button */}
                <button className='flex items-center text-gray-600 text-sm px-3 py-2'><FaPowerOff className='me-2'/> Logout</button>
              </div>
              }
            </div>
          }
        </div>
      </div>


      {/* navigation part */}
      <nav className='bg-black w-full text-white md:flex justify-center items-center p-3'>
        <div className='flex justify-between items-center text-2xl md:hidden '>
          <button onClick={() => setToggle(!toggle)}><FaBars className='text-3xl' /></button>
           {!token ?
          
            <Link to={'/login'} className='flex justify-center items-center ms-5 border rounded px-3 py-2 hover:bg-black hover:text-white '> <CiUser className='me-2' />Login</Link>
            :
            
            <div>
              {/* profile icon */}
              <button onClick={()=>setDropdown(!dropdown)} className='shadow-sm rounded hover:bg-gray-100 ms-1 p-1 '>
                <img height={'40px'} width={'40px'} style={{borderRadius:'50%'}} src={dp==""?"https://img.magnific.com/free-vector/businessman-character-avatar-isolated_24877-60111.jpg":dp.startsWith("https://lh3.googleusercontent.com")?dp:`${axiosInstance.defaults.baseURL}/Uploads/${dp}`} alt="profile" />
              </button> 
              {/* dropdown menu */}

              { dropdown &&
                <div className='bg-white absolute right-0 z-10 w-40 p-2 shadow rounded mt-2 ring-1 ring-black/10'>
                {/* profile Link */}
                <Link to={`/profile/${userId}`} className='flex items-center text-gray-600 text-sm px-3 py-2'><CiUser className='me-2'/>Profile</Link>
                {/* Logout button */}
                <button className='flex items-center text-gray-600 text-sm px-3 py-2'><FaPowerOff className='me-2'/> Logout</button>
              </div>
              }
            </div>
          }

        </div>
        <ul className={toggle ? 'flex flex-col' : 'md:flex hidden gap-10'}>
          <li> <Link to={'/'} className=''>HOME</Link></li>
          <li><Link to={'/books'} className=''>BOOKS</Link></li>
          <li><Link to={'/contact'}>CONTACT</Link></li>

        </ul>

      </nav>
    </>
  )
}

export default Header
