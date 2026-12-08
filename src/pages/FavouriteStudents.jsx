
import { useContext } from "react";
import { Heart, Users, Trash2, ArrowLeft, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";

import { StudentContext } from "../context/StudentContext";

function FavouriteStudents() {
  const { favourites, removeFromFavourite } = useContext(StudentContext);

  return (
    <div className="page-container">

      {/* Page Header */}
      <section className="page-header">
        <div>
          <span className="page-label">
            <Heart size={16} />
            YOUR COLLECTION
          </span>

          <h1>Favourite Students</h1>

          <p>
            All your selected students in one place.
            Manage your favourite collection here.
          </p>
        </div>
      </section>

      {/* Statistics */}
      <section className="stats-container">

        <div className="stat-card">
          <div className="stat-icon favourites-icon">
            <Heart size={23} />
          </div>

          <div>
            <h3>{favourites.length}</h3>
            <p>Favourite Students</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon students-icon">
            <Users size={23} />
          </div>

          <div>
            <h3>{favourites.length}</h3>
            <p>Selected Students</p>
          </div>
        </div>

      </section>

      {/* Favourite Students Section */}
      <section className="students-section">

        <div className="section-heading">
          <div>
            <h2>Your Favourites</h2>
            <p>Students you have added to your collection.</p>
          </div>

          <span className="student-total">
            {favourites.length} Students
          </span>
        </div>

        {favourites.length > 0 ? (

          <div className="students-grid">

            {favourites.map((student) => (
              <div className="student-card" key={student.id}>

                <div className="student-card-top">
                  <div className="student-avatar">
                    <img
                      src={student.avatar}
                      alt={student.name}
                    />
                  </div>

                  <span className="student-status selected">
                    Favourite
                  </span>
                </div>

                <div className="student-info">
                  <h3>{student.name}</h3>

                  <p className="student-roll">
                    <span>#</span>
                    {student.rollNo}
                  </p>

                  <div className="student-details">
                    <div>
                      <GraduationCap size={16} />
                      <span>{student.department}</span>
                    </div>

                    <span className="student-year">
                      {student.year}
                    </span>
                  </div>
                </div>

                <button
                  className="favourite-btn remove-btn"
                  onClick={() => removeFromFavourite(student.id)}
                >
                  <Trash2 size={18} />
                  Remove Favourite
                </button>

              </div>
            ))}

          </div>

        ) : (

          <div className="empty-state favourites-empty">
            <div className="empty-icon">
              <Heart size={38} />
            </div>

            <h3>No favourite students added yet</h3>

            <p>
              Your favourite collection is currently empty.
              Explore the student directory and add students you like.
            </p>

            <Link to="/" className="browse-btn">
              <ArrowLeft size={18} />
              Browse Students
            </Link>
          </div>

        )}

      </section>

    </div>
  );
}

export default FavouriteStudents;
