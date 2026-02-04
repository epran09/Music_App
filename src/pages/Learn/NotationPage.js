import { useState } from "react";
import LessonHeader from "../../components/lesson/LessonHeader";
import LessonSection from "../../components/lesson/LessonSection";
import InfoCard from "../../components/lesson/InfoCard";
import TryItBox from "../../components/lesson/TryItBox";
import LessonNavigation from "../../components/lesson/LessonNavigation";
import Staff from "../../components/music/Staff";

function NotationPage() {
  const [highlightedNotes, setHighlightedNotes] = useState({});

  const handleNoteClick = (index, note) => {
    // Example: Check if the clicked note is C/4
    const correctNote = "c/4";
    
    if (note === correctNote) {
      setHighlightedNotes(prev => ({
        ...prev,
        [index]: "correct"
      }));
    } else {
      setHighlightedNotes(prev => ({
        ...prev,
        [index]: "incorrect"
      }));
    }

    // Reset after 2 seconds
    setTimeout(() => {
      setHighlightedNotes(prev => {
        const newState = { ...prev };
        delete newState[index];
        return newState;
      });
    }, 2000);
  };

  return (
    <main>
      <div>
        <LessonHeader
          title="Music Notation"
          subtitle="Learn how music is written and read"
        />

        <LessonSection title="What is music notation?">
          Music notation is a visual system used to represent musical sounds.
        </LessonSection>

        <InfoCard>
          🎵 Higher notes are placed higher on the staff.
        </InfoCard>

        <TryItBox question="Can you find middle C? Click on it!">
          <Staff 
            notes={["c/4", "d/4", "e/4", "f/4"]} 
            interactive={true}
            onNoteClick={handleNoteClick}
            highlightedNotes={highlightedNotes}
          />
        </TryItBox>

      </div>

      <LessonNavigation />
    </main>
  );
}

export default NotationPage;