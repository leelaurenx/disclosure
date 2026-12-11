import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import { CourseProvider } from "./content/CourseContext";
import { SINGLE_COURSE } from "./content/singleCourse";
import { DayPage } from "./pages/DayPage";
import { CheckIn } from "./pages/CheckIn";
import { NotFound } from "./pages/NotFound";

// Two routing modes:
// - Single-course deployment (SINGLE_COURSE set, e.g. the /burnout/ build): the
//   one course is mounted at the site root. The root URL shows Day 1 with the
//   welcome modal; /day/N and /check-in sit directly under it.
// - Multi-course dev app: each course lives under its own /:course namespace.
// Either way the course entry URL shows Day 1 with the welcome modal, and
// Continue advances to .../day/1; deep links to a day show no modal. The two
// courses never link to each other.
export default function App() {
  if (SINGLE_COURSE) {
    return (
      <Routes>
        <Route
          path="/"
          element={
            <CourseProvider slug={SINGLE_COURSE}>
              <Outlet />
            </CourseProvider>
          }
        >
          <Route index element={<DayPage intro />} />
          <Route path="day/:day" element={<DayPage />} />
          <Route path="check-in" element={<CheckIn />} />
          <Route path="*" element={<Navigate to="/day/1" replace />} />
        </Route>
      </Routes>
    );
  }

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
