import React from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <div>
        <ul className='flex justify-center gap-[4vw] bg-red-500 text-white h-[5vh] items-center'>
            <li> <Link to={"/"}> Home </Link></li>
            <li> <Link to={"/about-us"} > About </Link></li>
            <li> <Link to={"/course"}> Courses </Link></li>
        </ul>
    </div>
  )
}
