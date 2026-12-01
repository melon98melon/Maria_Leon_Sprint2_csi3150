import React from "react";

export default function ScheduleSummary({ courses, onRemoveCourse }) {
  const totalCredits = courses.reduce((sum, course) => sum + course.credits, 0);

  if (courses.length <= 0) {
    return (
      <div>
        <p>No courses selected yet.</p>
      </div>
    );
  }

  return (
    <div>
      {totalCredits > 16 && (
        <p className="warning-msg">
          Warning: Credit overload (exceeds 16 credits).
        </p>
      )}
      <ul>
        {courses.map((course) => (
          <li key={course.id}>
            <span>
              <strong>{course.code}</strong> — {course.title} ({course.credits}{" "}
              cr)
            </span>
            <button onClick={() => onRemoveCourse(course)}>Remove</button>
          </li>
        ))}
      </ul>

      <p>
        Total Credits:
        {totalCredits}
      </p>
    </div>
  );
}
