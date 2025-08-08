import {
  Navigate,
  RouterProvider,
  createBrowserRouter,
} from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import { useDispatch, useSelector } from "react-redux";
import ProtectedRoutes from "./components/ProtectedRoutes";
import { Home, Login, Profile, Signup, SingleImage } from "./pages";
import { login, authReady } from "./app/features/userSlice";
import { auth } from "./firebase/config";
import { onAuthStateChanged } from "firebase/auth";
function App() {
  const { user, isAuthReady } = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const routes = createBrowserRouter([
    {
      path: "/",
      element: (
        <ProtectedRoutes user={user}>
          <MainLayout />
        </ProtectedRoutes>
      ),
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "/profile",
          element: <Profile />,
        },
        {
          path: "/singleImage/:id",
          element: <SingleImage />,
        },
      ],
    },
    {
      path: "/login",
      element: user ? <Navigate to="/" /> : <Login />,
    },
    {
      path: "/signup",
      element: user ? <Navigate to="/" /> : <Signup />,
    },
  ]);

  onAuthStateChanged(auth, (user) => {
    if (user?.displayName && user?.photoURL) {
      dispatch(login(user));
    }
    dispatch(authReady());
  });

  return (
    <>{isAuthReady && <RouterProvider router={routes}></RouterProvider>}</>
  );
}

export default App;
