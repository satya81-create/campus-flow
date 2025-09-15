

import { useEffect, useState } from "react";

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    const savedPosts = JSON.parse(localStorage.getItem("projects")) || [];
    const scores = {};

    savedPosts.forEach((post) => {
      scores[post.author] = (scores[post.author] || 0) + (post.likes || 0);
    });

    const sorted = Object.entries(scores)
      .map(([author, likes]) => ({ author, likes }))
      .sort((a, b) => b.likes - a.likes);

    setLeaderboard(sorted);
  }, []);

  return (
    <div className="card" id="leaderboard">
      <h2>Leaderboard</h2>
      {leaderboard.length === 0 ? (
        <p>No projects or likes yet.</p>
      ) : (
        <ol>
          {leaderboard.map((entry, i) => (
            <li key={i}>
              {entry.author} - {entry.likes} 👍
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
