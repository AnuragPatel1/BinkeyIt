import React, { useState } from 'react'
import { FaRegEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import toast from 'react-hot-toast';
import Axios from '../utils/Axios';
import SummaryApi from '../common/SummaryApi';

const Register = () => {

    const [data,setData] = useState({
        name:"",
        email:"",
        password:"",
        confirmPassword:""
    })

    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    const handleChange = (e)=>{
        const {name, value} = e.target
        setData((prev)=>{
           return{
            ...prev, [name] : value
           }
        })
    }

    const validateValue = Object.values(data).every(el => el)
    
    console.log(data);
    
    const handleSubmit = async(e) => {
       e.preventDefault()
       if(data.password !== data.confirmPassword){
           toast.error("password and confirm password must be same")
           return;
       }
       
       try {
        const response = await Axios({
          ...SummaryApi.register, data:data
        }) 
        toast.success(response.response.data.message)
      } catch (error) {
        // console.log(error)
        toast.error(error.response.data.message)
       }

      
    }

  return (
   <section className='w-full container mx-auto px-2'>

       <div className='bg-white my-4 w-full max-w-lg mx-auto rounded p-7'>
           <p>Welcome to BinkeyIt</p>

           <form className='grid gap-4 mt-6' onSubmit={handleSubmit}>

              <div className='grid gap-1 '> 
                <label htmlFor='name'>Name :</label>
                <input
                   type='text' autoFocus id='name'
                   className='bg-blue-50 p-2 border rounded outline-none focus:border-amber-300'
                   name='name'
                   value={data.name}
                   onChange={handleChange}
                   placeholder='Enter Your Name'
                />
              </div>

              <div className='grid gap-1'> 
                <label htmlFor='email'>Email :</label>
                <input
                   type='email' id='email'
                   className='bg-blue-50 p-2 border rounded outline-none  focus:border-amber-300'
                   name='email'
                   value={data.email}
                   onChange={handleChange}
                   placeholder='Enter Your Email'
                />
              </div>

              <div className='grid gap-1'> 
                <label htmlFor='password'>Password :</label>
                <div className='bg-blue-50 p-2 border rounded flex items-center focus-within:border-amber-300'>
                    <input
                    type={showPassword ? 'text' : 'password'} id='password'
                    className='w-full outline-none'
                    name='password'
                    value={data.password}
                    onChange={handleChange}
                    placeholder='Password'
                    />
                    <div className='cursor-pointer' onClick={()=>setShowPassword(!showPassword)}>
                        {
                            !showPassword ? <FaRegEye /> : <FaEyeSlash />
                        }
                        </div>
                </div>
              </div>

               <div className='grid gap-1'> 
                <label htmlFor='confirmPassword'>Confirm Password :</label>
                 <div className='bg-blue-50 p-2 border rounded flex items-center focus-within:border-amber-300'>
                    <input
                    type={showConfirmPassword ? 'text' : 'password'} id='confirmPassword'
                    className='w-full outline-none'
                    name='confirmPassword'
                    value={data.confirmPassword}
                    onChange={handleChange}
                    placeholder='Confirm Password'
                    />
                    <div className='cursor-pointer' onClick={()=>setShowConfirmPassword(!showConfirmPassword)}>
                        {
                            !showConfirmPassword ? <FaRegEye /> : <FaEyeSlash />
                        }
                        </div>
                </div>
              </div>
              
              <button disabled={!validateValue} className={`cursor-pointer ${validateValue ? 'bg-green-700' : "bg-gray-500"} text-white py-2 rounded font-semibold my-3 tracking-wide`}>Register</button>

           </form>
       </div>


   </section>
  )
}

export default Register