import { Navigate, Route, Routes } from "react-router-dom";
import { DayPage } from "./pages/DayPage";
import { CheckIn } from "./pages/CheckIn";

export default function App() {
  return (
    <Routes>
      {/* The course opens directly on Day 1, where the intro modal greets
          first-time visitors. There is no separate landing page. */}
      <Route path="/" element={<Navigate to="/day/1" replace />} />
      <Route path="/day/:day" element={<DayPage />} />
      <Route path="/check-in" element={<CheckIn />} />
      <Route path="*" element={<Navigate to="/day/1" replace />} />
    </Routes>
  );
}
