import { useState } from "react";
import Header from "./components/Header.jsx";
import SearchBar from "./components/SearchBar.jsx";
import StudentList from "./components/StudentList.jsx";
import initialStudents from "./data/students.js";

function App() {
  // State 1: the student list
  const [students] = useState(initialStudents);
  // State 2: the text typed in the search box
  const [search, setSearch] = useState("");

  // Live filter: runs on every render, so the list updates as the user types.
  // A student matches when the text appears in their name OR their course.
  const query = search.trim().toLowerCase();
  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(query) ||
      student.course.toLowerCase().includes(query)
  );

  return (
    <div className="app">
      <Header
        title="Bootcamp Directory"
        subtitle="Meet the students of our bootcamp"
        shown={filteredStudents.length}
        total={students.length}
      />

      <main className="main">
        <SearchBar value={search} onChange={setSearch} />
        <StudentList students={filteredStudents} />
      </main>

      <footer className="footer">
        <p>Bootcamp Directory &middot; Built with React</p>
      </footer>
    </div>
  );
}

export default App;
