import { useState, useEffect } from "react";
import "./App.css";
import JoinMeeting from "./joinmeeting.jsx";

export default function App() {
  const subjects = ["Web Development", "Java", "Python", "Machine Learning"];
  const mentors = ["Prakhar", "Anant", "Ankit", "Aman"];

  const [selectedSubject, setSelectedSubject] = useState("Select Subject");
  const [selectedMentor, setSelectedMentor] = useState("Select Mentor");
  const [showSubList, setShowSubList] = useState(false);
  const [showMentorList, setShowMentorList] = useState(false);

  const [date, setDate] = useState("");
  const [startHour, setStartHour] = useState("01");
  const [startMinute, setStartMinute] = useState("00");
  const [startPeriod, setStartPeriod] = useState("AM");

  const [endHour, setEndHour] = useState("01");
  const [endMinute, setEndMinute] = useState("00");
  const [endPeriod, setEndPeriod] = useState("AM");

  const [countdown, setCountdown] = useState(null);
  const [joinVisible, setJoinVisible] = useState(false);
  const [meetingData, setMeetingData] = useState(null);

  const hours12 = Array.from({ length: 12 }, (_, i) => (i + 1).toString().padStart(2, "0"));
  const minutes60 = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, "0"));

  const startTimer = () => {
    if (!date) {
      alert("⚠ Please select a date first!");
      return;
    }

    const selected = new Date(date);

    let sHr = parseInt(startHour);
    if (startPeriod === "PM" && sHr !== 12) sHr += 12;
    if (startPeriod === "AM" && sHr === 12) sHr = 0;

    selected.setHours(sHr);
    selected.setMinutes(parseInt(startMinute));
    selected.setSeconds(0);

    const now = new Date();
    const diff = Math.floor((selected - now) / 1000);

    if (diff <= 0) {
      setCountdown(0);
      setJoinVisible(true);
      return;
    }

    setCountdown(diff);
    setJoinVisible(false);
  };

  useEffect(() => {
    if (countdown === null || countdown <= 0) return;

    const interval = setInterval(() => {
      setCountdown(prev => {
        if (prev - 1 <= 0) {
          clearInterval(interval);
          setJoinVisible(true);
          setMeetingData({
            subject: selectedSubject,
            mentor: selectedMentor,
            date,
            start: `${startHour}:${startMinute} ${startPeriod}`,
            end: `${endHour}:${endMinute} ${endPeriod}`
          });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [countdown]);

  const formatTime = sec => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return `${h}h : ${m}m : ${s}s`;
  };

  if (meetingData) {
    return <JoinMeeting data={meetingData} onExit={()=>setMeetingData(null)} />;
  }

  return (
    <>
    <div className="navbar">📚 Class Scheduler System</div>

    <div className="layout">
      {/* SUBJECT */}
      <div className="card">
        <h3>📘 Subject</h3>
        <button className="dropdown-btn" onClick={()=>setShowSubList(!showSubList)}>
          {selectedSubject} ▼
        </button>
        {showSubList && (
          <ul className="list">
            {subjects.map(sub=>(
              <li key={sub} onClick={()=>{ setSelectedSubject(sub); setShowSubList(false) }}>{sub}</li>
            ))}
          </ul>
        )}
      </div>

      {/* MENTOR */}
      <div className="card">
        <h3>👨 Mentor</h3>
        <button className="dropdown-btn" onClick={()=>setShowMentorList(!showMentorList)}>
          {selectedMentor} ▼
        </button>
        {showMentorList && (
          <ul className="list">
            {mentors.map(men=>(
              <li key={men + Math.random()} onClick={()=>{ setSelectedMentor(men); setShowMentorList(false) }}>{men}</li>
            ))}
          </ul>
        )}
      </div>

      {/* DATE */}
      <div className="card">
        <h3>📅 Pick Date</h3>
        <input type="date" value={date} onChange={(e)=>setDate(e.target.value)} />
      </div>

      {/* START & END TIME */}
      <div className="card">
        <h3>⏱ Time Duration</h3>
        <div className="row">
          {/* Start */}
          <select value={startHour} onChange={(e)=>setStartHour(e.target.value)}>
            {hours12.map(h=><option key={"s"+h}>{h}</option>)}
          </select>
          <select value={startMinute} onChange={(e)=>setStartMinute(e.target.value)}>
            {minutes60.map(m=><option key={"sm"+m}>{m}</option>)}
          </select>
          <select value={startPeriod} onChange={(e)=>setStartPeriod(e.target.value)}>
            <option>AM</option><option>PM</option>
          </select>
        </div>

        <div className="row">
          {/* End */}
          <select value={endHour} onChange={(e)=>setEndHour(e.target.value)}>
            {hours12.map(h=><option key={"e"+h}>{h}</option>)}
          </select>
          <select value={endMinute} onChange={(e)=>setEndMinute(e.target.value)}>
            {minutes60.map(m=><option key={"em"+m}>{m}</option>)}
          </select>
          <select value={endPeriod} onChange={(e)=>setEndPeriod(e.target.value)}>
            <option>AM</option><option>PM</option>
          </select>
        </div>
      </div>

    </div>

    {/* Timer + Join */}
    <button className="join-btn" onClick={startTimer}>✅ Confirm & Start Countdown</button>
    {countdown > 0 && <div className="timer">⏳ Class Starts In: {formatTime(countdown)}</div>}
    {joinVisible && <button className="join-btn">🚀 JOIN CLASS</button>}

   <div className="footer">Class_Scheduler_System_USER</div>
    </>
  );
}
