import { useContext } from "react";
import AuthContext from "../../context/AuthContext";

const UserProfile = () => {
  const { user } = useContext(AuthContext);

  const getInitials = () => {
    const name = user.displayName.trim().split("");
    return name[0];
  };

  return (
    <div className="flex gap-2 md:p-3 py-2 md:border-1 border-gray-300 rounded-md max-w-full">
      <div
        className="h-12 w-12 rounded-full bg-secondary text-dark
        text-2xl flex items-center justify-center contain-size contain-paint"
      >
        {user.photoURL ? (
          <img src={user.photoURL} alt="user_image" />
        ) : (
          getInitials()
        )}
      </div>
      <div className="flex-col overflow-hidden justify-center hidden md:flex">
        <h1>{user.displayName}</h1>
        <h1 className="text-xs text-gray-400 truncate">{user.email}</h1>
      </div>
    </div>
  );
};
export default UserProfile;
