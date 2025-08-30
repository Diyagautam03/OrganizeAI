
import AuthContext, { AuthContextProvider } from "./context/AuthContext";
import { GlobalContextProvider } from "./context/GlobalContext";
import { TaskContextProvider } from "./context/TaskContext";

import "./App.css";
import AiAssistant from "./components/Assistant/AiAssistant";

import { Routes, Route, } from "react-router-dom";
import MyNotes from "./components/notes";
import Home from "./components/dashboard/Home";
import SideMenu from "./components/dashboard/SideMenu";

import MyTask from "./components/tasks";
import Settings from "./components/settings/Settings";

import { ApiKeyDialog } from "./components/dashboard/ApiKeyDialog";
import UserSignup from "./components/userauth/UserSignup";

import { useContext } from "react";

function App() {

  return (
    <>
      <AuthContextProvider>
        <GlobalContextProvider>
          <TaskContextProvider>
            <ApiKeyDialog />
            <div className="flex w-full h-screen">
              <Authenticated>
                <SideMenu />
              </Authenticated>

              <Routes>
                <Route path="/login" exact element={<UserSignup login />} />
                <Route path="/signup" exact element={<UserSignup login={false} />} />
                <Route path="/" exact element={<Home />} />
                <Route
                  path="/assistant"
                  exact
                  element={
                    <Wrapper style={{ padding: 0 }}>
                      <AiAssistant />
                    </Wrapper>
                  }
                />
                <Route
                  path="/notes"
                  exact
                  element={
                    <Wrapper>
                      <MyNotes showFilters={true} />
                    </Wrapper>
                  }
                />
                <Route
                  path="/tasks"
                  exact
                  element={
                    <Wrapper>
                      <MyTask />
                    </Wrapper>
                  }
                />
                <Route
                  path="/settings"
                  exact
                  element={
                    <Wrapper>
                      <Settings />
                    </Wrapper>
                  }
                />
              </Routes>
            </div>

          </TaskContextProvider>
        </GlobalContextProvider>
      </AuthContextProvider>
    </>
  );
}

function Authenticated({ children }) {
  const { user } = useContext(AuthContext)
  return user && children
}

function Wrapper({ children, ...props }) {
  return (
    <div
      className="bg-secondary/70 mt-8 border-t-1 rounded-tl-xl p-4 max-w-full overflow-auto w-full"
      {...props}
    >
      {children}
    </div>
  );
}

export default App;


