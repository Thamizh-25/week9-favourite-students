
import { useState } from "react";
import { Users, Heart, Search, GraduationCap } from "lucide-react";

import students from "../data/students";
import StudentCard from "../components/StudentCard";
import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

function StudentList() {
  const [searchTerm, setSearchTerm] = useState("");

  const { favourites } = useContext(StudentContext);

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.rollNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page-container">

      {/* Page Header */}
      <section className="page-header">
        <div>
          <span className="page-label">
            <GraduationCap size={16} />
            STUDENT DIRECTORY
          </span>

          <h1>Discover Students</h1>

          <p>
            Explore the student directory and add your favourite students
            to your personal collection.
          </p>
        </div>
      </section>

      {/* Statistics */}
      <section className="stats-container">

        <div className="stat-card">
          <div className="stat-icon students-icon">
            <Users size={23} />
          </div>

          <div>
            <h3>{students.length}</h3>
            <p>Total Students</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon favourites-icon">
            <Heart size={23} />
          </div>

          <div>
            <h3>{favourites.length}</h3>
            <p>Favourite Students</p>
          </div>
        </div>

      </section>

      {/* Search and Section Heading */}
      <section className="students-section">

        <div className="section-heading">
          <div>
            <h2>All Students</h2>
            <p>Browse and select your favourite students.</p>
          </div>

          <span className="student-total">
            {filteredStudents.length} Students
          </span>
        </div>

        <div className="search-container">
          <Search size={20} />

          <input
            type="text"
            placeholder="Search by name, roll number or department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Student Cards */}
        {filteredStudents.length > 0 ? (
          <div className="students-grid">
            {filteredStudents.map((student) => (
              <StudentCard
                key={student.id}
                student={student}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Search size={40} />
            <h3>No students found</h3>
            <p>Try searching with another name or roll number.</p>
          </div>
        )}

      </section>

    </div>
  );
}

export default StudentList;
