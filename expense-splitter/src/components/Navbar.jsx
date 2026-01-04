import React from 'react'
import {useNavigate , NavLink } from 'react-router-dom'

const Navbar = () => {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };
  return (
    <nav className='bg-violet-500 text-white flex justify-between items-center top-0 sticky'>
        <div className='text-2xl font-bold p-3'>FairSplit</div>
        <ul className='flex gap-2 text-xl '>
            <NavLink  className={(e)=>{return e.isActive ? "block p-3  bg-violet-600 hover:font-bold transition-all" : "block p-3 hover:font-bold transition-all "}} to="/groups" end><li>Groups</li></NavLink>
            <NavLink  className={(e)=>{return e.isActive ? "block p-3  bg-violet-600 hover:font-bold transition-all" : "block p-3 hover:font-bold transition-all "}} to="/insights" end><li>Insights</li></NavLink>
            <button className="block p-3 hover:font-bold transition-all" onClick={logout}>Logout</button>
         </ul>
    </nav>
  )
}

export default Navbar
