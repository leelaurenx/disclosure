import { Route, Routes } from "react-router-dom";
import { Home } from "./pages/Home";
import { DayPage } from "./pages/DayPage";
import { CheckIn } from "./pages/CheckIn";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/day/:day" element={<DayPage />} />
      <Route path="/check-in" element={<CheckIn />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );
}
