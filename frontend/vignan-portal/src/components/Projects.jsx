import { useState, useEffect } from "react";
import { getImageFromFile } from "../utils/helpers";

export default function Projects({ user, posts, setPosts }) {
  const [projectDesc, setProjectDesc] = useState("");
  const [projectPic, setProjectPic] = useState(null);
  const [picWidth, setPicWidth] = useState(300);

  // Save posts to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(posts));
  }, [posts]);

  const addProjectPost = async () => {
    if (user.role !== "user") {
      alert("Only students can post projects");
      return;
    }
    const desc = projectDesc.trim();
    if (!desc) {
      alert("Please enter a project description");
      return;
    }
    const imgSrc = await getImageFromFile(projectPic);
    const post = {
      author: user.name,
      desc,
      imgSrc,
      picWidth: parseInt(picWidth) || 300,
      date: new Date(),
      likes: 0, // 👈 initialize likes
    };
    setPosts([...posts, post]);
    setProjectDesc("");
    setProjectPic(null);
  };

  // handle like button
  const handleLike = (i) => {
    const updated = [...posts];
    updated[i].likes = (updated[i].likes || 0) + 1;
    setPosts(updated);
  };

  return (
    <div className="card" id="projects">
      <h2>Projects</h2>

      <label>Project Description:</label>
      <textarea
        rows={3}
        placeholder="Describe your project..."
        value={projectDesc}
        onChange={(e) => setProjectDesc(e.target.value)}
      />

      <label>Add Picture (optional):</label>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setProjectPic(e.target.files[0] || null)}
      />

      <label>Picture width (px):</label>
      <input
        type="number"
        value={picWidth}
        min={50}
        max={800}
        onChange={(e) => setPicWidth(e.target.value)}
      />

      <button className="primary" onClick={addProjectPost}>
        Post Project
      </button>

      <div id="projectPosts">
        {posts.map((post, i) => (
          <div className="post-box" key={i}>
            <strong>{post.author}</strong>{" "}
            <em>({new Date(post.date).toLocaleString()})</em>
            <p>{post.desc}</p>
            {post.imgSrc && (
              <img src={post.imgSrc} style={{ width: post.picWidth + "px" }} />
            )}
            {/* 👍 Like Button */}
            <button onClick={() => handleLike(i)}>
              👍 {post.likes || 0}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

