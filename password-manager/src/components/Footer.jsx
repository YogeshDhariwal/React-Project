import React from 'react'

const Footer = () => {
  return (
    <footer className="w-full bg-gradient-to-r from-indigo-200 via-purple-200 to-blue-200 py-4 shadow-inner rounded-t-2xl flex justify-center items-center text-gray-700 font-semibold text-sm md:text-base fixed bottom-0 left-0">
      <span>
        Created with <img src="heart.svg" alt="heart" className="inline w-4 h-4 mx-1 align-text-bottom" /> by Yogesh Dhariwal
      </span>
    </footer>
  )
}

export default Footer