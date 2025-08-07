import React from "react";
import { Route, Routes } from "react-router-dom";
import CreateProjects from "./pages/CreateProjects";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<CreateProjects/>}>
      </Route>
    </Routes>
  );
};

export default App;
