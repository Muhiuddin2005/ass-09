import React, { use } from 'react';
import logo from '../assets/logo.png'
import { Link } from 'react-router';
import MyLink from './MyLink';
import { AuthContext } from '../context/AuthContext';
import { signOut } from 'firebase/auth';
import { toast } from 'react-toastify';
import { auth } from '../firebase/firebase.config';
import { CircleLoader } from 'react-spinners';
const Navbar = () => {
  const { user, setUser, loading } = use(AuthContext);
  const logOut = (e) => {
    e.preventDefault();
    signOut(auth)
      .then(() => {
        toast.success("Signed out successfully!");
        setUser(null);
      })
      .catch((error) => {
        toast.error(error.message);
      });
  }
  return (

    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
            <li><MyLink to='/'> Home</MyLink> </li>
            <li><MyLink to='/Plants'> Plants</MyLink> </li>
            <li><MyLink to='/myProfile'> MyProfile</MyLink> </li>
          </ul>
        </div>
        <Link to='/' className='flex w-1/10 items-center'>
          <img className='w-full' src={logo} />
        </Link>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li><MyLink to='/'> Home</MyLink> </li>
          <li><MyLink to='/Plants'> Plants</MyLink> </li>
          <li><MyLink to='/myProfile'> MyProfile</MyLink> </li>
        </ul>
      </div>

      {loading ? <div className="navbar-end flex gap-3"><CircleLoader
        color="#13f709"
        speedMultiplier={3}
      /></div>: (user ? (<div className="navbar-end flex gap-3"><details className="dropdown dropdown-end">
        <summary className="btn m-1"><img className='h-8 w-8 justify-end' src={(user?.photoURL) || "https://avatar.iran.liara.run/public"} alt="" /></summary>
        <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
          <li><a>{user?.displayName || "Anonymous"}</a></li>
          <li><button onClick={logOut}>Log out</button></li>
        </ul>
      </details></div>) : (<div className="navbar-end flex gap-3"><div className='bg-green-300 p-1 text-sm h-8 w-17 flex items-center justify-center rounded-2xl'>
        <MyLink to='/logIn'>
          Log in
        </MyLink>
      </div>
        <div className='bg-green-300 p-1 text-sm h-8 w-17 flex items-center justify-center rounded-2xl'>
          <MyLink to='signUp'>
            Register
          </MyLink>
        </div></div>
      ))}



    </div>
  );
};

export default Navbar;