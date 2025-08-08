import React from "react";
import { useSelector } from "react-redux";
import MenuBar from "./MenuBar";

export default function Navbar() {
  const { user } = useSelector((store) => store.user);
  return (
    <div
      className="flex justify-between items-center gap-14 mt-4 w-[80%] m-auto px-12 py-5 pr-2 border-1 border-white rounded-4xl 
      bg-white/10 backdrop-blur-md shadow-lg"
    >
      <div>
        <h2 className="text-2xl">Logo</h2>
      </div>
      <div className="flex gap-4 items-center">
        <ul className="flex gap-4 text-l">
          <li className=" hover:text-gray-700">
            <a href="#">Home</a>
          </li>
          <li className=" hover:text-gray-700">
            <a href="#">Profile</a>
          </li>
        </ul>
        <ul className="flex gap-4 text-l">
          <li className=" hover:text-gray-700">
            <a href="#">Images</a>
          </li>
          <li className=" hover:text-gray-700">
            <a href="#">Contact</a>
          </li>
        </ul>
        <div className="flex ml-10 gap-4 items-center">
          <MenuBar />
        </div>
      </div>
    </div>
  );
}
