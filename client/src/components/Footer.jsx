import React from 'react'
import {FaFacebook} from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className='border-t'>
        <div className='container flex mx-auto p-4 text-center flex-col md:flex-row md:justify-between gap-2'>
            <p>© All Rights Reserved 2025</p>

            <div className='flex items-center gap-4 justify-center text-2xl'>
              <a href='' className='hover:text-amber-300'>
                <FaFacebook/>
              </a>
              <a href=''className='hover:text-amber-300'>
                <FaInstagram/>
              </a>
               <a href=''className='hover:text-amber-300'>
                <FaLinkedin/>
              </a>
              

            </div>
        </div>
    </footer>
  )
}

export default Footer