// StudentCard: one reusable card. All data comes in through props.
// The avatar is made from the student's initials, so no image files are needed.
const getInitials = (name) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

// Pick one of 6 avatar colours from the student number (BC-2026-001 -> 1)
const getColorClass = (studentId) => {
  const number = parseInt(studentId.split("-").pop(), 10) || 0;
  return "avatar-color-" + (number % 6);
};

function StudentCard({ name, email, course, studentId }) {
  return (
    <article className="card">
      <div className={"avatar " + getColorClass(studentId)} aria-hidden="true">
        {getInitials(name)}
      </div>

      <h2 className="card-name">{name}</h2>
      <p className="card-course">{course}</p>

      <dl className="card-details">
        <div className="card-row">
          <dt>Email</dt>
          <dd>
            <a href={"mailto:" + email}>{email}</a>
          </dd>
        </div>
        <div className="card-row">
          <dt>Student ID</dt>
          <dd>{studentId}</dd>
        </div>
      </dl>
    </article>
  );
}

export default StudentCard;
