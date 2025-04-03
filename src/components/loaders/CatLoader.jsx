import Image from 'next/image'
import React from 'react'

const CatLoader = () => {
  return (
    <div className='size-60 flex justify-center items-center'>
      <Image src="/assets/svgs/loaders/blue-cat.svg" alt='loader' width={200} height={200} /> 
    </div>
  )
}

export default CatLoader
