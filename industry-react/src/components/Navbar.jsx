import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex justify-center gap-x-10 text-sm mb-10'>
        <NavLink to="/"  className={(e) => e.isActive && "text-red-300"}>Home</NavLink>
        <NavLink to="/recipes" className={(e) => e.isActive && "text-red-300"}>Recipes</NavLink>
        <NavLink to="/about" className={(e) => e.isActive && "text-red-300"}>About</NavLink>
        <NavLink to="/create-recipe" className={(e) => e.isActive && "text-red-300"}>Create Recipe</NavLink>
    </div>
  )
}

export default Navbar