import { useEffect, useRef, useState } from "react";
import { Renderer, Stave, StaveNote, Voice, Formatter } from "vexflow";
import "../../styles/staff.css";

function Staff({ 
  notes = ["c/4"], 
  interactive = false,
  correctNote = null,
  onNoteClick = null,
  highlightedNotes = {} // { 0: 'correct', 1: 'incorrect' }
}) {
  const containerRef = useRef(null);
  const [clickedNotes, setClickedNotes] = useState({});
  const noteElementsRef = useRef([]);

  useEffect(() => {
    containerRef.current.innerHTML = "";
    noteElementsRef.current = [];

    const renderer = new Renderer(
      containerRef.current,
      Renderer.Backends.SVG
    );

    renderer.resize(500, 150);
    const context = renderer.getContext();

    const stave = new Stave(10, 20, 480);
    stave.addClef("treble");
    stave.setContext(context).draw();

    // Create StaveNote objects from the notes array
    const staveNotes = notes.map((note) => {
      return new StaveNote({
        clef: "treble",
        keys: [note],
        duration: "q",
      });
    });

    // Create a voice - set mode to SOFT to allow incomplete measures
    const voice = new Voice({ 
      num_beats: notes.length, 
      beat_value: 4 
    }).setMode(Voice.Mode.SOFT);
    
    voice.addTickables(staveNotes);

    // Format and justify the notes to the stave width
    new Formatter().joinVoices([voice]).format([voice], 420);

    // Render the voice
    voice.draw(context, stave);

    // Make notes interactive if needed
    if (interactive) {
      const svgElement = containerRef.current.querySelector("svg");
      const noteGroups = svgElement.querySelectorAll(".vf-stavenote");

      noteGroups.forEach((noteGroup, index) => {
        noteElementsRef.current[index] = noteGroup;
        
        // Apply highlighting if exists
        applyHighlight(noteGroup, index);

        // Add click handlers
        noteGroup.style.cursor = "pointer";
        noteGroup.addEventListener("click", () => handleNoteClick(index, notes[index]));
        
        // Add hover effect
        noteGroup.addEventListener("mouseenter", () => {
          if (!highlightedNotes[index]) {
            noteGroup.style.opacity = "0.7";
          }
        });
        noteGroup.addEventListener("mouseleave", () => {
          if (!highlightedNotes[index]) {
            noteGroup.style.opacity = "1";
          }
        });
      });
    }
  }, [notes, interactive, highlightedNotes]);

  const applyHighlight = (noteGroup, index) => {
    const highlightType = highlightedNotes[index];
    
    if (highlightType === "correct") {
      // Green highlight for correct notes
      const noteheads = noteGroup.querySelectorAll(".vf-notehead path");
      noteheads.forEach(notehead => {
        notehead.style.fill = "#22c55e";
        notehead.style.stroke = "#22c55e";
      });
      
      // Create a glow effect
      const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      const bbox = noteGroup.getBBox();
      circle.setAttribute("cx", bbox.x + bbox.width / 2);
      circle.setAttribute("cy", bbox.y + bbox.height / 2);
      circle.setAttribute("r", "20");
      circle.setAttribute("fill", "none");
      circle.setAttribute("stroke", "#22c55e");
      circle.setAttribute("stroke-width", "2");
      circle.setAttribute("opacity", "0.5");
      noteGroup.insertBefore(circle, noteGroup.firstChild);
      
    } else if (highlightType === "incorrect") {
      // Red highlight for incorrect notes
      const noteheads = noteGroup.querySelectorAll(".vf-notehead path");
      noteheads.forEach(notehead => {
        notehead.style.fill = "#ef4444";
        notehead.style.stroke = "#ef4444";
      });
      
      // Create a glow effect
      const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      const bbox = noteGroup.getBBox();
      circle.setAttribute("cx", bbox.x + bbox.width / 2);
      circle.setAttribute("cy", bbox.y + bbox.height / 2);
      circle.setAttribute("r", "20");
      circle.setAttribute("fill", "none");
      circle.setAttribute("stroke", "#ef4444");
      circle.setAttribute("stroke-width", "2");
      circle.setAttribute("opacity", "0.5");
      noteGroup.insertBefore(circle, noteGroup.firstChild);
    }
  };

  const handleNoteClick = (index, note) => {
    if (onNoteClick) {
      onNoteClick(index, note);
    }
    
    setClickedNotes(prev => ({
      ...prev,
      [index]: true
    }));
  };

  return <div ref={containerRef} className="staff-container" />;
}

export default Staff;