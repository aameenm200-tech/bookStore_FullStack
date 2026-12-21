import React, { useEffect, useState } from 'react'
import { FaUserEdit } from 'react-icons/fa'
import { FaPen } from 'react-icons/fa6'
import { IoCloseSharp } from 'react-icons/io5'
import axiosInstance from '../../API/axiosInstance'
import { ToastContainer, toast } from 'react-toastify'

function Edit() {
  const [offcanvas, setOffcanvas] = useState(false)
  const [userDetails, setUserDetails] = useState({
    username: "",
    password: "",
    cPassword: "",
    picture: "",
    role: "",
    bio: "",
    id: ""
  })

  const [existingPicture, setExistingPicture] = useState("")
  const [ preview, setPreview] = useState("")
  const [imageFileType , setImageFileType] = useState(true)
  const [passwordMatch, setPassworMatch] = useState(false)

  useEffect(() => {
    if (sessionStorage.getItem("users")) {
      const user = JSON.parse(sessionStorage.getItem("users"))
      setUserDetails({ ...userDetails, username: user.username, role: user.role, bio: user.bio, id: user._id })
      setExistingPicture(user.picture)
    }
  }, [])

  console.log(userDetails);
  // console.log(existingPicture);

  const handleFileUpload = (e)=>{
    // console.log(e.target.files[0]);
    const imageFile = e.target.files[0]
    if(imageFile.type.startsWith("image/")){
      setUserDetails({...userDetails,picture:e.target.files[0]})
      const url = URL.createObjectURL(e.target.files[0])
      setPreview(url)
      setImageFileType(false)
    }else{
      setImageFileType(true)
    }
  }
  
const checkPasswordMatch = (data)=>{
  setUserDetails({...userDetails,cPassword:data})
  userDetails.password==data ? setPassworMatch(false) : setPassworMatch(true)
}

const resetProfileForm = ()=>{
const user = JSON.parse(sessionStorage.getItem("users"))
setUserDetails({username:user.username,role:user.role,bio:user.bio,id:user._id,password:"",cPassword:"",picture:""})
setExistingPicture(user.picture)
setPreview("")
  setImageFileType(true)
  setPassworMatch(false)
}

const handleUserUpdate = async ()=>{
  const {username,password,cPassword,bio,id,picture} = userDetails
  if(!username || !password || !cPassword || !bio){
    toast.info("please fill the form completely")
  }

}

  return (
    <div>
      {/* Button */}
      <button onClick={() => setOffcanvas(true)} className='bg-black text-white p-2 rounded font-bold flex items-center border hover:bg-white hover:text-black cursor-pointer justify-center '><FaUserEdit className='text-2xl me-2' /> Edit</button>
      {/* off Canvas */}
      {offcanvas &&
        <div>
          <div className='bg-gray-500/75 inset-0 fixed w-full h-full'></div>
          <div className="bg-white h-full z-50 fixed w-90 top-0 left-0">
            {/* head */}
            <div className='flex justify-between items-center mb-5 bg-black text-white p-3 text-3xl'>
              <h1>Update user Profile</h1>
              <IoCloseSharp onClick={() => setOffcanvas(false)} />
            </div>
            {/* body */}
            <div className='flex justify-center items-center my-5 flex-col'>
              <label htmlFor="user-profile">
                <input onChange={e=>handleFileUpload(e)} type="file" id='user-profile' hidden />
                {
                  existingPicture == "" ?
                    <img style={{ height: '100px', width: '100px', borderRadius: '50%' }} src={preview?preview:"https://img.magnific.com/free-vector/businessman-character-avatar-isolated_24877-60111.jpg"} alt="userprofile" />
                    :
                    existingPicture.startsWith("https://lh3.googleusercontent.com") ?
                      <img style={{ height: '100px', width: '100px', borderRadius: '50%' }} src={preview?preview:existingPicture} alt="userprofile" />
                      :
                      <img style={{ height: '100px', width: '100px', borderRadius: '50%' }} src={preview?preview:`${axiosInstance.defaults.baseURL}/Uploads/${existingPicture}`} alt="userprofile" />
                }
                <button style={{ marginLeft: '70px', marginTop: '-25px' }} className='bg-black text-white px-2 py-2 rounded-2xl fixed'><FaPen /></button>
              </label>
              {imageFileType && <div className='mt-5 text-yellow-500 text-sm'>Please Upload Image File</div>}
              {/* username */}
              <div className='mt-10 mb-3 w-full '>
                <input type="text" value={userDetails?.username} onChange={e=>setUserDetails({...userDetails,username:e.target.value})} placeholder='Username' className='w-full bg-gray-200 rounded-xl p-3' />
              </div>
              {/* password */}
              <div className=' mb-3 w-full '>
                <input type="password" value={userDetails?.password} onChange={e=>setUserDetails({...userDetails,password:e.target.value})} placeholder='New Password' className='w-full bg-gray-200 rounded-xl p-3' />
              </div>
              {/* new password */}
              <div className=' mb-3 w-full '>
                <input type="password" value={userDetails?.cPassword} onChange={e=>checkPasswordMatch(e.target.value)} placeholder='Confirm Password' className='w-full bg-gray-200 rounded-xl p-3' />
              </div>
              { passwordMatch &&
                <div className='text-sm text-yellow-500 mb-3'>*password and confirm password must be same </div>
                }
              {/* bio */}
              <div className=' mb-3 w-full '>
                <input type="text" value={userDetails?.bio} onChange={e=>setUserDetails({...userDetails,bio:e.target.value})} placeholder='Bio' className='w-full bg-gray-200 rounded-xl p-3' />
              </div>
              {/* Reset & Update */}
              <div className='flex justify-end w-full mt-5 px-5'>
                <button className='bg-yellow-600 px-5 py-2 rounded text-white font-bold ' onClick={resetProfileForm}>Reset</button>
                <button className='bg-green-600 px-5 py-2 rounded text-white font-bold ms-3' onClick={handleUserUpdate}>Update</button>
              </div>
            </div>
          </div>
        </div>
      }
      <ToastContainer position='top-center' theme='colored' autoClose={3000} />
    </div>
  )
}

export default Edit
