export default function Profile({ user }) {
  return (
    <div className="card" id="profile">
      <h2>Profile</h2>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Reg No:</strong> {user.reg}</p>
      <p><strong>Department:</strong> {user.dept || "-"}</p>
      <p><strong>Role:</strong> {user.role === "admin" ? "Admin" : "Student"}</p>
    </div>
  );
}
