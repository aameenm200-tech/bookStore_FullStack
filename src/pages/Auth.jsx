import { useFormik } from 'formik'
import React, { useState } from 'react'
import { FaEyeSlash, FaUser } from 'react-icons/fa'
import { FaEye } from 'react-icons/fa6'
import { Link, useNavigate } from 'react-router-dom'
import * as Yup from 'yup'
import { googleLoginAPI, LoginAPI, registerAPI } from '../Services/allAPI'
import { ToastContainer, toast } from 'react-toastify'
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";

function Auth({ insideRegister }) {
  const [togglePassword, setTogglePassword] = useState(false)

  const navigate = useNavigate()


  const formik = useFormik({
    initialValues: {
      username: "Demo",
      email: "",
      password: ""
    },
    validationSchema: Yup.object({
      username: Yup.string().min(3, "Must me atleast 3 characters ").required("required"),
      email: Yup.string().email("invalid email").required("required"),
      password: Yup.string().required("required")
    }),
    onSubmit: (values, { resetForm }) => {
      console.log(values);
      if (insideRegister) {
        handleRegister(values)
      }
      else {
        console.log("Login Api call");
        handleLogin(values)
      }
      resetForm()
    }
  })


  const handleLogin = async (userData) => {
    const result = await LoginAPI(userData)
    console.log(result);
    if (result.status == 200) {
      toast.success("Login successsfull")
      sessionStorage.setItem("token", result.data.token)
      sessionStorage.setItem("users", JSON.stringify(result.data.user))
      setTimeout(() => {
        if (result.data.user.role == 'admin') {
          navigate('/admin')
        }
        else {
          navigate('/')
        }
      }, 2500);

    }
    else {
      toast.error(result.response)
    }

  }

  const handleRegister = async (userData) => {
    const result = await registerAPI(userData)
    console.log(result);
    if (result.status == 201) {
      toast.success("Register Successfull... Please Login")
    }
    else {
      toast.error(result.response)
    }
    navigate('/login')

  }

  const handleGoogleLogin = async (credentialResponse) => {
    console.log(credentialResponse);

    const { email, name, picture } = jwtDecode(credentialResponse.credential)
    console.log(email, name, picture);

    // api call 
    const result = await googleLoginAPI({ username: name, email, picture, password: "googlePassword" })
    if(result.status==200){
      toast.success("Login successfull")
      sessionStorage.setItem("token",result.data.token)
      sessionStorage.setItem("users",JSON.stringify(result.data.user))
      setTimeout(() => {
        if(result.data.user.role=='admin'){
        navigate('/admin')
      }else{
        navigate('/')
      }
      }, 2500);
    }
  }

  return (
    <div className='w-full min-h-screen flex justify-center items-center bg-[url(login.png)] bg-cover bg-center'>
      <div className='p-10'>
        <h1 className='font-bold text-3xl text-center text-white'>BOOKSTORE</h1>
        <div style={{ width: '400px' }} className='bg-black/70 backdrop-blur-sm rounded-2xl text-white flex justify-center items-center flex-col my-5 p-5'>
          <div style={{ height: '90px', width: '90px', borderRadius: '50%' }} className=' border mb-5 flex flex-col justify-center items-center'>
            <FaUser className='text-5xl' />
          </div>
          <h1 className='text-2xl'>{insideRegister ? "Register" : "Login"}</h1>

          <form onSubmit={formik.handleSubmit} className='w-full'>
            {/* username */}
            {
              insideRegister &&
              <>
                <input name='username' value={formik.values.username} onChange={formik.handleChange} type="text" placeholder='Username' className='text-black bg-white p-2 rounded-xl w-full mt-5' />
                <div className='text-yellow-400 text-xs mb-4'>{formik.errors.username}</div>
              </>
            }

            {/* email */}
            <input name='email' value={formik.values.email} onChange={formik.handleChange} type="email" placeholder='E Mail' className='text-black bg-white p-2 rounded-xl w-full my-5' />
            <div className='text-yellow-400 text-xs mb-4'>{formik.errors.email}</div>

            {/* password */}
            <div className="flex items-center">
              <input name='password' value={formik.values.password} onChange={formik.handleChange} type={togglePassword ? "text" : "password"} placeholder='Password' className='text-black bg-white p-2 rounded-xl w-full mb-5' />
              {
                togglePassword ?
                  <FaEyeSlash onClick={() => setTogglePassword(!togglePassword)} className='text-gray-500 cursor-pointer text-xl' style={{ marginLeft: '-30px', marginTop: '-20PX' }} />
                  :
                  <FaEye onClick={() => setTogglePassword(!togglePassword)} className='text-gray-500 cursor-pointer text-xl' style={{ marginLeft: '-30px', marginTop: '-20PX' }} />
              }
            </div>
            <div className='text-yellow-400 text-xs mb-4'>{formik.errors.password}</div>
            {/* forgot password */}
            <div className='flex justify-between mb-5'>
              <p className='text-xs text-orange-300'>*Never share your passsword with others.</p>
              {
                !insideRegister &&
                <button className='text-xs underline text-blue-500'>Forgot PAssword</button>
              }
            </div>
            {/* login / register button */}
            <div className=' my-5 text-center'>
              {
                insideRegister ?
                  <button type='submit' className='bg-blue-500 w-full p-2 rounded-xl'>Register</button>
                  :
                  <button type='submit' className='w-full bg-blue-500 p-2 rounded-xl'>Login</button>
              }
            </div>
            {/* Google Authentication */}
            {
              !insideRegister &&
              <div className='text-center my-5'>
                <p>---------------------OR---------------------</p>
                <div className='flex justify-center items-center w-full mt-2'>
                  <GoogleLogin
                    onSuccess={credentialResponse => {
                      handleGoogleLogin(credentialResponse)
                    }}
                    onError={() => {
                      console.log('Login Failed');
                    }}
                  />
                </div>
              </div>
            }
            {/* new or already user */}
            <div className='text-center'>
              {
                insideRegister ?
                  <p>Existing User? <Link to={'/login'} className='underline ms-4 text-blue-500'>Login</Link></p>
                  :
                  <p>New User? <Link to={'/register'} className='underline ms-4 text-blue-500'>Register</Link></p>
              }

            </div>
          </form>
        </div>
      </div>
      <ToastContainer position='top-center' theme='colored' autoClose={3000} />
    </div>
  )
}

export default Auth
