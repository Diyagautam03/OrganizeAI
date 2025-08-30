import { onAuthStateChanged, signOut } from "firebase/auth";
import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../lib/firebase";

const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  const [user, setUser] = useState(undefined);

  const navigate = useNavigate();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        console.log(user)
        setUser(user);
      } else {
        navigate('/login', { replace: true })
        setUser(null)
      }
    });
    return () => {
      unsub();
    };
  }, []);

  const logout = () => {
    signOut(auth);
    setUser(null);

    navigate("/signup", { replace: true })
  };

  return (
    <AuthContext.Provider value={{ user, setUser, logout }}>
      {user === undefined ? "Loading..." : children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
