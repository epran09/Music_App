import { Link } from "react-router-dom";

function LearnHome() {
  return (
    <div>
      <h1>Learn Music 🎼</h1>
      <p>Choose a topic to get started:</p>

      <ul>
        <li>
          <Link to="/learn/theory">Basic Music Theory</Link>
        </li>
        <li>
             <Link to="/learn/notation">Music Notation</Link>
        </li>
      </ul>
    </div>
  );
}

export default LearnHome;
