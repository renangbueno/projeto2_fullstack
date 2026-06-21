import { useContext } from "react";

import Login from "./components/Login";
import Search from "./components/Search";
import Insert from "./components/Insert";

import { AuthContext } from "./contexts/AuthContext";

export default function App() {

  const {

    token,

    logout

  } = useContext(AuthContext);

  if (!token) {

    return (
      <div className="container">

        <div>

          <h1>AgePredict</h1>

          <Login />

        </div>
      </div>

    );

  }

  return (
    <div className="container">

      <div>

        <h1>AgePredict</h1>

        <button onClick={logout}>

          Sair

        </button>

        <Insert />

        <hr />

        <Search />

      </div>
    </div>

  );

}