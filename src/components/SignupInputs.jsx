import FormControl from "@mui/material/FormControl";
import Input from "@mui/material/Input";
import InputLabel from "@mui/material/InputLabel";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useState } from "react";
import { useSignup } from "../hooks/useSignup";
import { useNavigate, Link } from "react-router-dom";

export default function SignupInputs() {
  const [showPassword, setShowPassword] = useState(false);
  const [firstName, setFirstName] = useState("");
  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const navigate = useNavigate();

  const { isPending, signup } = useSignup();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const displayName = formData.get("displayName");
    const email = formData.get("email");
    const password = formData.get("password");
    await signup(displayName, email, password);

    navigate("/login");
  };
  return (
    <div className="relative">
      <header className="lg:flex hidden  gap-4 top-[-100px] left-[-120px] text-2xl absolute">
        <h2>Welcome</h2>
        {firstName == "" ? (
          <p className="text-2xl">user</p>
        ) : (
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="text-2xl outline-none  text-black"
          />
        )}
      </header>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5 items-center backdrop-blur-xl rounded-2xl p-5 border-2 border-black"
      >
        <h2 className="text-black text-2xl border-2 px-2 rounded-xl p-0.5">
          Signup
        </h2>
        <FormControl variant="standard" className="w-90">
          <InputLabel htmlFor="component-simple">Name</InputLabel>
          <Input
            id="input-name"
            type="text"
            name="displayName"
            onChange={(e) => setFirstName(e.target.value)}
          />
        </FormControl>
        <FormControl variant="standard" className="w-90">
          <InputLabel htmlFor="component-simple">Email</InputLabel>
          <Input id="input-email" type="email" name="email" />
        </FormControl>
        <FormControl variant="standard">
          <InputLabel htmlFor="standard-adornment-password">
            Password
          </InputLabel>
          <Input
            className="w-90"
            name="password"
            id="standard-adornment-password"
            type={showPassword ? "text" : "password"}
            endAdornment={
              <InputAdornment position="end">
                <IconButton
                  aria-label={
                    showPassword ? "hide the password" : "display the password"
                  }
                  onClick={handleClickShowPassword}
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            }
          />
        </FormControl>
        <FormControl variant="standard">
          <InputLabel htmlFor="standard-adornment-password">
            Confirm Password
          </InputLabel>
          <Input
            className="w-90"
            name="confirm-password"
            id="standard-adornment-password"
            type={showPassword ? "text" : "password"}
            endAdornment={
              <InputAdornment position="end">
                <IconButton
                  aria-label={
                    showPassword ? "hide the password" : "display the password"
                  }
                  onClick={handleClickShowPassword}
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            }
          />
        </FormControl>
        <button
          type="submit"
          className="mt-5 border-b-2 rounded-[5px] px-2 tracking-[1px]  hover:px-8 hover:tracking-[4px] transition-all duration-500 ease-in-out lg:text-black text-white"
        >
          Signup
        </button>

        <div className="flex w-full items-center text-sm mt-5 justify-between">
          <button className="cursor-pointer border-2 px-2 rounded-xl">
            Google
          </button>
          <div className="flex gap-2">
            <p className="text-gray-700">If you have already?</p>
            <button
              type="button"
              className=" cursor-pointer border-b-2  lg:text-black text-white"
            >
              <Link to="/login">Login here</Link>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
