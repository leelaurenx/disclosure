import * as React from "react";
import { Navigate, useParams } from "react-router-dom";
import { courseBySlug, type Course } from "./courses";
import { activateCourse } from "../store/useCourseState";

// Resolves the `:course` URL segment to a Course and makes it available to every
// page/component via useCourse(). Also points the localStorage-backed store at
// that course's namespace, synchronously, before children render — so answers
// stay isolated per course. An unknown slug falls back to the dev index.
const CourseCtx = React.createContext<Course | null>(null);

export function CourseProvider({ children }: { children: React.ReactNode }) {
  const { course: slug } = useParams();
  const course = courseBySlug(slug);

  // Activate the store namespace during render, before any child reads state.
  // useMemo keeps it to once per storage key.
  const storageKey = course?.storageKey;
  React.useMemo(() => {
    if (storageKey) activateCourse(storageKey);
  }, [storageKey]);

  if (!course) return <Navigate to="/" replace />;

  return <CourseCtx.Provider value={course}>{children}</CourseCtx.Provider>;
}

export function useCourse(): Course {
  const course = React.useContext(CourseCtx);
  if (!course) {
    throw new Error("useCourse must be used within a CourseProvider");
  }
  return course;
}
