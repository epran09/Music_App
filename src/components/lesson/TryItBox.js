function TryItBox({ question, children }) {
  return (
    <div className="try-it">
      <strong>Try it 🎯</strong>
      <p>{question}</p>
      {children}
    </div>
  );
}

export default TryItBox;
