import { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";

const App = () => {
  const [isAuth, setIsAuth] = useState(!!localStorage.getItem("token"));

  if (!isAuth) {
    return (
      <>
        <Register onAuth={() => setIsAuth(true)} />
        <Login onAuth={() => setIsAuth(true)} />
      </>
    );
  }

  return <Dashboard />;
};

export default App;
