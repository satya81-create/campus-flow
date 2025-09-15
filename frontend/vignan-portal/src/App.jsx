import { useState } from "react";
import Header from "./components/Header";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  return (
    <div>
      <Header />
      {!currentUser ? (
        <Login onLogin={setCurrentUser} />
      ) : (
        <Dashboard currentUser={currentUser} onLogout={() => setCurrentUser(null)} />
      )}
    </div>
  );
}

export default App;
