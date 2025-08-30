import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { useContext } from "react";
import { IoMdLogOut } from "react-icons/io";
import { SlOptions } from "react-icons/sl";
import AuthContext from "../../context/AuthContext";

const UserProfile = () => {
  const { user, logout } = useContext(AuthContext);

  const getInitials = () => {
    if (user?.displayName) {
      return user.displayName.trim()[0];
    }
    if (user?.email) {
      return user.email.trim()[0].toUpperCase();
    }
    return "?"; // fallback if neither exists
  };

  return (
    <div className="flex gap-2 md:p-3 py-2 md:border-1 border-gray-300 rounded-md max-w-full">
      <div className="flex items-center gap-1 max-w-full">
        <div
          className="h-12 w-12 rounded-full bg-secondary text-dark
        text-2xl flex items-center justify-center contain-size contain-paint"
        >
          {user?.photoURL ? (
            <img src={user.photoURL} alt="user_image" />
          ) : (
            getInitials()
          )}
        </div>

        <div className="flex-col overflow-hidden justify-center hidden md:flex">
          <h1>{user?.displayName}</h1>
          <h1 className="text-xs text-gray-400 truncate">{user.email}</h1>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger className="hidden md:flex" asChild>
            <Button size="sm" variant="ghost"><SlOptions /></Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="start">
            <DropdownMenuItem>
              <IoMdLogOut />
              <button className="cursor-pointer" onClick={logout}>Log Out</button>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};
export default UserProfile;
