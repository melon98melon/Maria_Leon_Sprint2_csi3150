/**
 * COMPONENT: App.jsx (Main Parent Component)
 * ------------------------------------------
 * This is the main component of the app.
 * It stores the `selectedCourses` state (the courses the user has added).
 * It passes data and functions down to child components.
 */
import { useState } from "react";
import { COURSES } from "./data/courses";
import CourseList from "./CourseList";
import ScheduleSummary from "./ScheduleSummary";

function App() {
  const [selectedCourses, setSelectedCourses] = useState([]);

  // Adds a course to selectedCourses if it is not already in the list
  function handleAddCourse(course) {
    // .some() checks if at least one course in selectedCourses already has the same id (returns true or false)
    const alreadyAdded = selectedCourses.some((item) => item.id === course.id);
    if (alreadyAdded) return;

    //ticket 1: the new coyurse was added to the previous list incorrectly
    setSelectedCourses([...selectedCourses, course]);
  }

  function onRemoveCourse(course) {
    setSelectedCourses((prevCourses) =>
      prevCourses.filter((item) => item.id !== course.id),
    );
  }

  return (
    <main>
      <h1>OU CSE Semester Course Planner</h1>

      <p>Selected Courses: {selectedCourses.length}</p>

      <CourseList courses={COURSES} onAddCourse={handleAddCourse} />

      <hr />

      <h2>Course Schedule</h2>
      {/* TICKET 2: Render your ScheduleSummary component below this line */}
      <ScheduleSummary
        courses={selectedCourses}
        onRemoveCourse={onRemoveCourse}
      />
    </main>
  );
}

export default App;
