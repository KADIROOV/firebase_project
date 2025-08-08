import React from "react";
import { useSelector } from "react-redux";

export default function Home() {
  const { user } = useSelector((store) => store.user);
  return (
    <div className="flex w-[80%] mt-10 m-auto gap-10 mb-10">
      <div className="w-[80%] h-[550px] bg-white/10 backdrop-blur-md shadow-lg rounded-3xl flex justify-center items-center">
        1
      </div>
      <div className="flex flex-col w-full">
        <div className="w-[100%] h-[220px] bg-white/10 backdrop-blur-md shadow-lg rounded-3xl px-15 py-10">
        2
        </div>
        <div className="w-[100%] h-[290px] bg-white/10 backdrop-blur-md shadow-lg mt-10 rounded-3xl flex justify-center items-center">
          3
        </div>
      </div>
    </div>
  );
}
