import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import { CourseProvider } from "./content/CourseContext";
import { DayPage } from "./pages/DayPage";
import { CheckIn } from "./pages/CheckIn";
import { NotFound } from "./pages/NotFound";

// Each course lives under its own `/:course` namespace (e.g. /burnout/day/3). The
// course entry URL (/:course) renders Day 1 with the welcome modal open — it
// stands in for a landing page; deep links to /:course/day/N show the content
// with no modal. The two courses are fully isolated: nothing inside a course
// links to the other, and there is no index that lists them. At release each
// course is served from its own base URL; the bare root isn't exposed.
export default function App() {
  return (
    <Routes>
      <Route
        path="/:course"
        element={
          <CourseProvider>
            <Outlet />
          </CourseProvider>
        }
      >
        <Route index element={<DayPage intro />} />
        <Route path="day/:day" element={<DayPage />} />
        <Route path="check-in" element={<CheckIn />} />
        <Route path="*" element={<Navigate to="day/1" replace />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
