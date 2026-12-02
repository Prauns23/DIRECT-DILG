import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      {/* /login, /dashboard will be added here */}
    </Routes>
  );
}