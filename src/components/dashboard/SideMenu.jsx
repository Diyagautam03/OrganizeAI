import { FaClipboardList, FaHome } from "react-icons/fa";
import { FiEdit } from "react-icons/fi";
import { MdOutlineAssistant } from "react-icons/md";
import { IoMdLogOut, IoMdSettings } from "react-icons/io";
import { useLocation, useNavigate } from "react-router-dom";
import UserProfile from "../userauth/UserProfile";
import { Button } from "../ui/button";
import AuthContext from "../../context/AuthContext";
import { useContext } from "react";





const SIDE_MENU_DATA = [
  {
    id: "01",
    label: "Home",
    icon: FaHome,
    path: "/",
  },
  {
    id: "02",
    label: "Ai assistant",
    icon: MdOutlineAssistant,
    path: "/assistant",
  },
  {
    id: "03",
    label: "Notes",
    icon: FiEdit,
    path: "/notes",
  },
  {
    id: "04",
    label: "Tasks",
    icon: FaClipboardList,
    path: "/tasks",
  },
  {
    id: "04",
    label: "Settings",
    icon: IoMdSettings,
    path: "/settings",
  },

  //   {
  //     id: "04",
  //     label: "Logout",
  //     icon: IoMdLogOut,
  //     path: "logout",
  //   },
];

const SideMenu = () => {
  const { logout } = useContext(AuthContext)

  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = (path) => {
    console.log(location);
    navigate(path);
  };

  return (
    <div className="flex flex-col w-fit md:w-72 h-[100%] p-2 md:p-4 py-2 sticky top-0">
      <div className="flex flex-col items-center justify-center gap-3 mt-6 mb-5">
        <UserProfile />
      </div>
      {SIDE_MENU_DATA.map((item, index) => {
        return (
          <button
            key={`menu_${index}`}
            className={`cursor-pointer w-full flex items-center gap-4  p-3 rounded-lg mb-1 text-foreground/90 ${location.pathname === item.path ? " bg-secondary/70" : ""
              }
          `}
            onClick={() => handleClick(item.path)}
          >
            <item.icon className="text-xl" />
            <span className="md:inline-block hidden">{item.label}</span>
          </button>
        );
      })}

      <div className="flex flex-1 justify-end items-end md:hidden">
        <Button onClick={logout} variant="ghost"><IoMdLogOut /></Button>
      </div>

    </div>
  );
};

export default SideMenu;

//
