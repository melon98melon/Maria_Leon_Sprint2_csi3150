/**
 * COMPONENT: CourseList.jsx
 * -------------------------
 * This component displays the list of available OU CSE courses on the page.
 * It receives two props from App.jsx:
 *   - courses: the array of course objects to display
 *   - onAddCourse: the function to run when a user clicks the "Add" button
 */
function CourseList({ courses, onAddCourse }) {
  return (
    <section>
      <h2>Available OU CSE Courses</h2>
      <ul>
        {courses.map((course) => (
          // ticket 1 solution: added key
          <li key={course.id}>
            <span>
              <strong>{course.code}</strong> — {course.title} ({course.credits}{" "}
              cr)
            </span>
            <button onClick={() => onAddCourse(course)}>Add</button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default CourseList;
