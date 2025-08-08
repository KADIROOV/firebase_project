import React from "react";
import SignupInputs from "../components/SignupInputs";

export default function Signup() {
  return (
    <main>
      <div className="registration lg:flex hidden h-full grow"></div>
      <div className="registration grow lg:bg-none grid place-items-center">
        <SignupInputs />
      </div>
    </main>
  );
}
