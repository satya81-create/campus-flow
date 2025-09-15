import { useState } from "react";
import Profile from "./Profile";
import Courses from "./Courses";
import Projects from "./Projects";
import Notifications from "./Notifications";
import Discussion from "./Discussion";
import Leaderboard from "./Leaderboard";

export default function Dashboard({ currentUser, onLogout }) {
  const [section, setSection] = useState("profile");
  const [projectPosts, setProjectPosts] = useState([]);
  const [notificationPosts, setNotificationPosts] = useState([]);

  return (
    <div>
      <nav>
        <button onClick={() => setSection("profile")}>Profile</button>
        <button onClick={() => setSection("courses")}>Courses</button>
        <button onClick={() => setSection("projects")}>Projects</button>
        <button onClick={() => setSection("discussion")}>Discussion</button>
        <button onClick={() => setSection("notifications")}>Notifications</button>
        <button onClick={() => setSection("leaderboard")}>Leaderboard</button>
        <button onClick={onLogout}>Logout</button>
      </nav>

      <div className="container">
        {section === "profile" && <Profile user={currentUser} />}
        {section === "courses" && <Courses user={currentUser} />}
        {section === "projects" && (
          <Projects
            user={currentUser}
            posts={projectPosts}
            setPosts={setProjectPosts}
          />
        )}
        {section === "discussion" && <Discussion />}
        {section === "notifications" && (
          <Notifications
            user={currentUser}
            posts={notificationPosts}
            setPosts={setNotificationPosts}
          />
        )}
        {section === "leaderboard" && <Leaderboard />}
      </div>
    </div>
  );
}
