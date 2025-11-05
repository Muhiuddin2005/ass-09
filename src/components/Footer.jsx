import React from 'react';
import logo from '../assets/logo.png'

const Footer = () => {
  return (
    <div>
      <footer className="footer sm:footer-horizontal bg-neutral text-neutral-content p-10">
          <aside>
          <div>
            <img className='w-full rounded-[120px]' src={logo} alt="" />
          </div>
        </aside>
        <nav>
          <h6 className="footer-title">Quick Links</h6>
          <div className="grid gap-2">
            <a className="link link-hover">About</a>
            <a className="link link-hover">Contact</a>
            <a className="link link-hover">Privacy Policy</a>
          </div>
        </nav>
        <nav>
          <h6 className="footer-title">Social Links</h6>
          <div className="grid grid-flow-col gap-4">
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="fill-current">
                <path d="M12 2.163c3.204 0 3.584.012 4.849.07 1.366.062 2.633.334 3.608 1.31.975.975 1.247 2.242 1.31 3.608.058 1.265.069 1.645.069 4.849s-.012 3.584-.07 4.849c-.062 1.366-.334 2.633-1.31 3.608-.975.975-2.242 1.247-3.608 1.31-1.265.058-1.645.069-4.849.069s-3.584-.012-4.849-.07c-1.366-.062-2.633-.334-3.608-1.31-.975-.975-1.247-2.242-1.31-3.608C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.849c.062-1.366.334-2.633 1.31-3.608C4.518 2.497 5.785 2.225 7.151 2.163 8.416 2.105 8.796 2.163 12 2.163zm0-2.163C8.741 0 8.332.013 7.052.072 5.78.131 4.602.407 3.635 1.374 2.667 2.341 2.391 3.519 2.332 4.791.273 6.071 0 8.741 0 12c0 3.259.273 5.929 2.332 7.209.059 1.272.335 2.449 1.303 3.416.967.967 2.145 1.243 3.416 1.303C8.332 23.987 8.741 24 12 24s3.668-.013 4.948-.072c1.272-.059 2.449-.335 3.416-1.303.967-.967 1.243-2.145 1.303-3.416C23.987 17.668 24 17.259 24 12s-.013-3.668-.072-4.948c-.059-1.272-.335-2.449-1.303-3.416C20.658.407 19.481.131 18.209.072 16.929.013 16.519 0 12 0z"></path>
                <path d="M12 5.838A6.162 6.162 0 0 0 5.838 12 6.162 6.162 0 0 0 12 18.162 6.162 6.162 0 0 0 18.162 12 6.162 6.162 0 0 0 12 5.838zm0 10.162A4 4 0 1 1 16 12a4 4 0 0 1-4 4z"></path>
                <circle cx="18.406" cy="5.594" r="1.44"></circle>
              </svg>
            </a>
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="fill-current">
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"></path>
              </svg>
            </a>
            <a href="https://www.pinterest.com" target="_blank" rel="noopener noreferrer">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="fill-current">
                <path d="M12 0C5.372 0 0 5.373 0 12c0 5.084 3.163 9.416 7.619 11.097-.106-.942-.201-2.389.043-3.418.219-.952 1.412-6.066 1.412-6.066s-.36-.719-.36-1.779c0-1.666.966-2.91 2.166-2.91 1.02 0 1.514.767 1.514 1.683 0 1.025-.652 2.554-.987 3.973-.281 1.19.595 2.16 1.767 2.16 2.12 0 3.757-2.237 3.757-5.46 0-2.851-2.049-4.85-4.972-4.85-3.389 0-5.37 2.541-5.37 5.167 0 1.03.395 2.135.888 2.736.098.12.112.224.082.344-.09.377-.29 1.19-.33 1.355-.052.215-.171.262-.397.158-1.478-.687-2.402-2.844-2.402-4.583 0-3.73 2.709-7.15 7.81-7.15 4.1 0 7.282 2.928 7.282 6.83 0 4.066-2.555 7.338-6.116 7.338-1.193 0-2.316-.619-2.7-1.354l-.733 2.79c-.265 1.023-.984 2.3-1.462 3.078 1.089.337 2.242.521 3.438.521 6.627 0 12-5.373 12-12S18.627 0 12 0z"></path>
              </svg>
            </a>
          </div>
        </nav>
      </footer>
      <footer className="footer bg-neutral text-neutral-content flex items-center justify-center pb-10">
        © 2025 GreenNest. All rights reserved.
      </footer>
    </div>
  );
};

export default Footer;
