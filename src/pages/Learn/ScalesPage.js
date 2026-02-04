import LessonHeader from "../../components/lesson/LessonHeader";
import LessonSection from "../../components/lesson/LessonSection";
import LessonNavigation from "../../components/lesson/LessonNavigation";

function ScalesPage() {
  return (
    <main><div>
      <LessonHeader
        title="Scales"
        subtitle="Understand how notes are grouped together"
      />

      <LessonSection title="What is a scale?">
        A scale is a sequence of notes ordered by pitch.
      </LessonSection>

      <LessonNavigation
        prev="/learn/notation"
        next="/learn/rhythm"
      />
    </div></main>
    
  );
}

export default ScalesPage;
