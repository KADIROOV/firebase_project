import FormControl from "@mui/material/FormControl";
import Input from "@mui/material/Input";
import InputLabel from "@mui/material/InputLabel";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useState } from "react";
import { useLogin } from "../hooks/useLogin";
import { useNavigate, Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function LoginInputs() {
  const [showPassword, setShowPassword] = useState(false);
  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth || {});

  const { isPending, login } = useLogin();

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = formData.get("email");
    const password = formData.get("password");
    login(email, password);

    navigate("/login");
  };
  return (
    <div className="relative">
      <header className="lg:flex hidden  gap-4 top-[-100px] left-[-120px] text-2xl absolute">
        Welcome back {user?.displayName ? user.displayName : ""}
      </header>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5 items-center backdrop-blur-xl rounded-2xl p-5 border-2 border-black"
      >
        <h2 className="text-black text-2xl border-2 px-2 rounded-xl p-0.5">
          Login
        </h2>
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
        <button
          type="submit"
          className="mt-10 border-b-2 rounded-[5px] px-2 tracking-[1px]  hover:px-8 hover:tracking-[4px] transition-all duration-500 ease-in-out lg:text-black text-white"
        >
          Login
        </button>

        <div className="flex w-full items-center text-sm mt-15 justify-between">
          <div className="flex gap-2">
            <p className="text-gray-700">If you don't have any account?</p>
            <button
              type="button"
              className=" cursor-pointer border-b-2  lg:text-black text-white"
            >
              <Link to="/signup">SignUp here</Link>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
