import CatLoader from '@/components/loaders/CatLoader'
import React from 'react'

const Loading = () => {
  return (
    <div className="flex justify-center items-center flex-1 w-full h-full"><CatLoader /></div>
  )
}

export default Loading
