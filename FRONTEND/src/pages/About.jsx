import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>
        <div className='text-2xl text-center pt-8 border-t'>
          <Title text1="ABOUT" text2="US"/>
        </div>

        <div className='my-10 flex flex-col md:flex-row gap-16'>
          <img src={assets.about_img} alt="" className='w-full md:max-w-[450px]' />
          <div className='flex flex-col justifufy-center gap-6 md:w-1/2 text-gray-600'>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed, laudantium.</p>
          <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sint, consectetur!</p>

          <b className='text-gray-800'>Our Mission</b>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quae.</p>
          </div>

        </div>

        <div className='text-4xl py-4'>
            <Title text1="WHY" text2="CHOOSE US"/>
        </div>

        <div className='flex flex-col md:flex-row text-sm mb-20'>
          <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
            <b>Quality Assurence:</b>
            <p text-gray-600>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis, officia.</p>
          </div>

          <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
            <b>Convenience:</b>
            <p text-gray-600>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis, officia.</p>
          </div>

          <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
            <b>Exceptional Customer Service:</b>
            <p text-6ray-400>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis, officia.</p>
          </div>
        </div>

        <NewsletterBox/>

    </div>
  )
}

export default About