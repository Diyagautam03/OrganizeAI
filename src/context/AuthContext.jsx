import { createContext, useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../lib/firebase";
import UserSignup from "../components/userauth/UserSignup";

const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        console.log(user);
        setUser(user);
      }
    });
    return () => {
      unsub();
    };
  }, []);

  const logout = () => {
    signOut(auth);
    setUser(null);
  };
  return (
    <AuthContext.Provider value={{ user, setUser, logout }}>
      {!user ? <UserSignup /> : children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
