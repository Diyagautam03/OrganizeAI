import HomeContainer from "./components/tasks";
import { AuthContextProvider } from "./context/AuthContext";
import { GlobalContextProvider } from "./context/GlobalContext";
import { TaskContextProvider } from "./context/TaskContext";

import "./App.css";
import AiAssistant from "./components/Assistant/AiAssistant";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import MyNotes from "./components/notes";
import Home from "./components/dashboard/Home";
import SideMenu from "./components/dashboard/SideMenu";
import NotesRenderer from "./components/notes/NotesRenderer";
import MyTask from "./components/tasks";

function App() {
  return (
    <>
      <AuthContextProvider>
        <GlobalContextProvider>
          <TaskContextProvider>
            <Router>
              <div className="flex w-full h-screen">
                <SideMenu />
                <Routes>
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
                </Routes>
              </div>
            </Router>
          </TaskContextProvider>
        </GlobalContextProvider>
      </AuthContextProvider>
    </>
  );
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
