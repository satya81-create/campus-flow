import { useState } from "react";
import { getImageFromFile } from "../utils/helpers";

export default function Notifications({ user, posts, setPosts }) {
  const [notifDesc, setNotifDesc] = useState("");
  const [notifPic, setNotifPic] = useState(null);
  const [notifPicWidth, setNotifPicWidth] = useState(300);

  const [comment, setComment] = useState("");

  const addNotificationPost = async () => {
    if (user.role !== "admin") {
      alert("Only admin can post notifications with pictures");
      return;
    }
    const desc = notifDesc.trim();
    if (!desc) {
      alert("Please enter notification description");
      return;
    }
    const imgSrc = await getImageFromFile(notifPic);
    const post = {
      author: user.name,
      desc,
      imgSrc,
      picWidth: parseInt(notifPicWidth) || 300,
      date: new Date(),
      comments: []
    };
    setPosts([...posts, post]);
    setNotifDesc("");
    setNotifPic(null);
  };

  const addNotificationComment = () => {
    if (user.role === "admin") {
      alert("Admin cannot post comments");
      return;
    }
    const text = comment.trim();
    if (!text) {
      alert("Please enter a comment");
      return;
    }
    if (posts.length === 0) {
      alert("No notifications to comment on");
      return;
    }
    const copy = posts.slice();
    const last = { ...copy[copy.length - 1] };
    last.comments = [...(last.comments || []), `${user.name}: ${text}`];
    copy[copy.length - 1] = last;
    setPosts(copy);
    setComment("");
  };

  return (
    <div className="card" id="notifications">
      <h2>Notifications</h2>

      <div id="notificationForm">
        <label>Notification Description:</label>
        <textarea
          rows={3}
          placeholder="Write your notification..."
          value={notifDesc}
          onChange={(e) => setNotifDesc(e.target.value)}
        />

        <label>Add Picture (admin only):</label>
        <input
          type="file"
          accept="image/*"
          disabled={user.role !== "admin"}
          onChange={(e) => setNotifPic(e.target.files[0] || null)}
          style={{ opacity: user.role !== "admin" ? 0.5 : 1 }}
        />

        <label>Picture width (px):</label>
        <input
          type="number"
          value={notifPicWidth}
          min={50}
          max={800}
          disabled={user.role !== "admin"}
          onChange={(e) => setNotifPicWidth(e.target.value)}
        />

        <button className="primary" onClick={addNotificationPost}>
          Post Notification
        </button>
      </div>

      <div id="notificationPosts">
        {posts.map((post, i) => (
          <div className="post-box" key={i}>
            <strong>{post.author}</strong>{" "}
            <em>({new Date(post.date).toLocaleString()})</em>
            <p>{post.desc}</p>
            {post.imgSrc && (
              <img src={post.imgSrc} style={{ width: post.picWidth + "px" }} />
            )}

            {post.comments && post.comments.length > 0 && (
              <div style={{ marginTop: 10, paddingTop: 10, borderTop: "1px solid #ccc" }}>
                {post.comments.map((c, idx) => (
                  <p key={idx}>{c}</p>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <h3>Comments</h3>
      <div className="comment-box">
        <textarea
          rows={3}
          placeholder="Add comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          style={{ width: "100%" }}
        />
        <button className="primary" onClick={addNotificationComment}>
          Post Comment
        </button>
      </div>
    </div>
  );
}
