import StudentCard from "./StudentCard.jsx";

// StudentList: turns an array of student objects into a grid of cards.
// map() runs once per student and returns one <StudentCard /> each time.
function StudentList({ students }) {
  if (students.length === 0) {
    return (
      <p className="empty" role="status">
        No students match your search. Try another name or course.
      </p>
    );
  }

  return (
    <section className="grid" aria-label="Student list">
      {students.map((student) => (
        <StudentCard
          key={student.id}
          name={student.name}
          email={student.email}
          course={student.course}
          studentId={student.id}
        />
      ))}
    </section>
  );
}

export default StudentList;
