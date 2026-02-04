import { Link, useLocation } from "react-router-dom";
import { lessons } from "../../data/lessonOrder";

function LessonNavigation() {
  const location = useLocation();

  const currentIndex = lessons.findIndex(
    (lesson) => lesson.path === location.pathname
  );

  const prevLesson = lessons[currentIndex - 1];
  const nextLesson = lessons[currentIndex + 1];

  return (
    <nav className="lesson-nav">
      {prevLesson ? (
        <Link to={prevLesson.path}>← {prevLesson.title}</Link>
      ) : (
        <span />
      )}

      <Link to="/learn">Back to Learn</Link>

      {nextLesson ? (
        <Link to={nextLesson.path}>{nextLesson.title} →</Link>
      ) : (
        <span />
      )}
    </nav>
  );
}

export default LessonNavigation;
