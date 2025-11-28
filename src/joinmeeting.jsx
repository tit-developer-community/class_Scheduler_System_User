export default function JoinMeeting({ data, onExit }) {
  return (
    <div className="container card">
      <div className="meeting-screen" style={{
        background: "linear-gradient(135deg, #4f46e5, #06b6d4)",
        borderRadius: "14px",
        padding: "30px",
        color: "white",
        textAlign: "center"
      }}>
        <h1>✅ Class Meeting Started!</h1>
        <p><b>Subject:</b> {data.subject}</p>
        <p><b>Mentor:</b> {data.mentor}</p>
        <p><b>Date:</b> {data.date}</p>
        <p><b>Time:</b> {data.start} to {data.end}</p>

        <button className="join-btn" onClick={onExit}>❌ Exit</button>
      </div>
    </div>
  );
}
