import React from "react";
import LoginInputs from "../components/LoginInputs";

export default function Login() {
  return (
    <main>
      <div className="registration lg:flex hidden h-full grow"></div>
      <div className="registration grow lg:bg-none grid place-items-center">
        <LoginInputs />
      </div>
    </main>
  );
}
