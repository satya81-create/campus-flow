export default function Discussion() {
  return (
    <div className="card" id="discussion">
      <h2>Discussion Forum</h2>
      <textarea placeholder="Ask a question..." style={{ width: "100%", height: 80 }} />
      <button className="primary">Post</button>
    </div>
  );
}
