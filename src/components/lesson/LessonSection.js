function LessonSection({ title, children }) {
  return (
    <section className="lesson-section">
      <h2>{title}</h2>
      <p>{children}</p>
    </section>
  );
}

export default LessonSection;
