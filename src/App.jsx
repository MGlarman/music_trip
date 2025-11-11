import { BrowserRouter, Routes, Route } from "react-router-dom";
import FrontPage from "./pages/Frontpage";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<FrontPage />} />
      </Routes>
    </BrowserRouter>
  );
}
