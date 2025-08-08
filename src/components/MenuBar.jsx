import { useSelector } from "react-redux";
import { useLogout } from "../hooks/useLogout";
import { FiLogOut } from "react-icons/fi";

function MenuBar() {
  const { user } = useSelector((state) => state.user);
  const { isPending, logout } = useLogout();

  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-2">
        <img src={user.photoURL} width={24} />
        <h3>{user.displayName}</h3>
      </div>
      {!isPending ? (
        <button className="text-2xl cursor-pointer" onClick={logout}>
          <FiLogOut />
        </button>
      ) : (
        <button className="text-2xl cursor-pointer" disabled onClick={logout}>
          <FiLogOut />
        </button>
      )}
    </div>
  );
}

export default MenuBar;
