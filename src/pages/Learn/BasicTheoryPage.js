import { useState } from "react";
import LessonNavigation from "../../components/lesson/LessonNavigation";

// Notes including enharmonic equivalents
const noteFrequencies = {
  C4: 261.63,
  "C#/Db4": 277.18,
  D4: 293.66,
  "D#/Eb4": 311.13,
  E4: 329.63,
  F4: 349.23,
  "F#/Gb4": 369.99,
  G4: 392.0,
  "G#/Ab4": 415.30,
  A4: 440.0,
  "A#/Bb4": 466.16,
  B4: 493.88,
  C5: 523.25,
};

function playNote(frequency) {
  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  oscillator.type = "sine";
  oscillator.frequency.value = frequency;
  oscillator.start();
  oscillator.stop(audioCtx.currentTime + 0.5);
}

function BasicTheoryPage() {
  const [message, setMessage] = useState("");
  const [clickedNote, setClickedNote] = useState(null);

  const correctNote = "C4"; // first note of C major scale

  const handleAnswer = (note) => {
    playNote(noteFrequencies[note]);
    setClickedNote(note);

    if (note === correctNote) {
      setMessage(" C is the first note of the C major scale.");
    } else {
      setMessage(`Yes, Keep going`);
    }
  };

  // Helper to determine if a note is black key
  const isBlackKey = (note) => note.includes("#") || note.includes("b");

  return (
    <main>
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h1>🎵 Basic Music Theory:</h1>
      <h2>Notes & Scales</h2>
      <p>
        Notes are the smallest unit of music. They’re the individual sounds you play or sing. A scale is a sequence of notes arranged in order, like the major or minor scales. Think of scales as musical ladders; they give songs their mood and color.
      </p>

      

      

      <h2>Notes Recap</h2>
      <p>
        Notes in music are named C, D, E, F, G, A, B. After B, they repeat in higher/lower octaves.
      </p>

      <h2>Sharps & Flats</h2>
      <p>
        Sharps <strong>(#)</strong> raise a note by a half step. <br />
        Flats <strong>(b)</strong> lower a note by a half step.
      </p>

      <h3>Examples (merged enharmonic notes):</h3>
      <ul>
        <li>C → C# / Db</li>
        <li>D → D# / Eb</li>
        <li>F → F# / Gb</li>
        <li>G → G# / Ab</li>
        <li>A → A# / Bb</li>
      </ul>
<h3>Interactive Keyboard:</h3>
      <div style={{ display: "flex", gap: "2px", position: "relative", marginTop: "10px", height: "150px" }}>
        {Object.keys(noteFrequencies).map((note) => {
          const black = isBlackKey(note);
          const backgroundColor = black ? "#333" : "#fff";
          const color = black ? "#fff" : "#000";
          const clickedColor = clickedNote === note ? "#d1e7dd" : backgroundColor;

          return (
            <button
              key={note}
              onClick={() => handleAnswer(note)}
              style={{
                position: "relative",
                zIndex: black ? 2 : 1,
                width: black ? "40px" : "50px",
                height: black ? "90px" : "150px",
                marginLeft: black ? "-20px" : "0px",
                backgroundColor: clickedColor,
                color,
                border: "1px solid #333",
                borderRadius: "0 0 4px 4px",
                cursor: "pointer",
                boxShadow: black ? "2px 2px 4px rgba(0,0,0,0.5)" : "none",
                transition: "background-color 0.3s",
              }}
            >
              {note} {/* Shows merged label, e.g., C#/Db4 */}
            </button>
          );
        })}
      </div>
      {message && (
        <p style={{ marginTop: "15px", fontWeight: "bold", fontSize: "18px" }}>
          {message}
        </p>
      )}
      <p>
        Try clicking the sharp or flat notes on the keyboard to hear the difference in pitch!
      </p>
    </div>
    <LessonNavigation />
    </main>
  );
}

export default BasicTheoryPage;
