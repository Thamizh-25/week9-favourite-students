
import { useContext } from "react";
import { Heart, Check, GraduationCap, Hash } from "lucide-react";
import { StudentContext } from "../context/StudentContext";

function StudentCard({ student }) {
  const { favourites, addToFavourite } = useContext(StudentContext);

  const isFavourite = favourites.some(
    (item) => item.id === student.id
  );

  const handleFavourite = () => {
    if (!isFavourite) {
      addToFavourite(student);
    }
  };

  return (
    <div className="student-card">

      <div className="student-card-top">
        <div className="student-avatar">
          <img
            src={student.avatar}
            alt={student.name}
          />
        </div>

        <span className={`student-status ${isFavourite ? "selected" : ""}`}>
          {isFavourite ? "Favourite" : "Student"}
        </span>
      </div>

      <div className="student-info">
        <h3>{student.name}</h3>

        <p className="student-roll">
          <Hash size={15} />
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
        className={`favourite-btn ${isFavourite ? "added" : ""}`}
        onClick={handleFavourite}
        disabled={isFavourite}
      >
        {isFavourite ? (
          <>
            <Check size={18} />
            Added to Favourites
          </>
        ) : (
          <>
            <Heart size={18} />
            Add to Favourite
          </>
        )}
      </button>

    </div>
  );
}

export default StudentCard;
