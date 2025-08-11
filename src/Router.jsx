import { Route, Routes } from "react-router-dom";
import CreateProjects from "./pages/CreateProjects";
import { Playground } from "./pages/Playground";
export const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<CreateProjects/>}>
      </Route>
      <Route path="/project/:projectId" element={<Playground/>}>
      </Route>
    </Routes>
  )
}

