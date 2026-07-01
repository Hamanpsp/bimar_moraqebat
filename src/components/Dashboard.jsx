import React, { useState, useEffect } from 'react';
import { formatTime } from '../utils'; // ایمپورت از پوشه public

export default function Dashboard({ patient, onLogout }) {
  const [isCareRunning, setIsCareRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    let interval = null;
    if (isCareRunning) {
      interval = setInterval(() => setSeconds((prev) => prev + 1), 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isCareRunning]);

  return (
    <div className="container dashboard">
      <h2>پنل مدیریت مراقبت</h2>
      
      <div className="patient-info-card">
        <h4>بیمار تحت مراقبت:</h4>
        <p><strong>نام:</strong> {patient.name} | <strong>سن:</strong> {patient.age} سال</p>
        {patient.condition && <p><strong>نکات:</strong> {patient.condition}</p>}
      </div>

      <div className="timer-box">
        <h3>⏳ وضعیت شیفت مراقبت</h3>
        <div className="timer-display">{formatTime(seconds)}</div>
        
        {!isCareRunning ? (
          <button className="btn-start" onClick={() => setIsCareRunning(true)}>🏁 شروع مراقبت</button>
        ) : (
          <button className="btn-stop" onClick={() => setIsCareRunning(false)}>🛑 اتمام مراقبت</button>
        )}
      </div>

      <p className="toggle-link" style={{marginTop: '25px'}} onClick={onLogout}>
        تغییر بیمار یا خروج
      </p>
    </div>
  );
}