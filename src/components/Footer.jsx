import React from "react";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <div className="flex  justify-around items-center gap-14 mt-4 w-[100%] px-12 py-5 border-1 border-white bg-white/10 backdrop-blur-md shadow-lg">
      <div>
        <h2 className="text-3xl">LogoName</h2>
      </div>
      <div className="w-80 leading-8 text-l">
        Subscribe to our networks amet consectetur adipisicing elit. Ad ab quis
        aperiam sapiente molestiae, a tempora tenetur veniam, deleniti,
        doloribus consectetur facere quibusdam aliquam quos.
      </div>
      <div className="list-none items-center flex flex-col  gap-2 text-xl">
        <li>
          <a href="#">Home</a>
        </li>
        <li>
          <a href="#">Profile</a>
        </li>
        <li>
          <a href="#">Images</a>
        </li>
        <li>
          <a href="#">Contact</a>
        </li>
      </div>
      <div className="flex items-center gap-4 text-2xl list-none">
        <li className="cursor-pointer hover:text-violet-200">
          <a href="https://www.instagram.com/_kadirv.a">
            <FaInstagram />
          </a>
        </li>
        <li className="cursor-pointer hover:text-violet-200">
          <a href="https://www.facebook.com/elon_musk">
            <FaFacebook />
          </a>
        </li>
        <li className="cursor-pointer hover:text-violet-200">
          <a href="https://twitter.com/your_username">
            <FaTwitter />
          </a>
        </li>
        <li className="cursor-pointer hover:text-violet-200">
          <a href="https://www.linkedin.com/in/your_username">
            <FaLinkedin />
          </a>
        </li>
      </div>
    </div>
  );
}
  