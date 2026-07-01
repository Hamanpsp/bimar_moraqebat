import React from 'react';

export default function PatientForm({ patient, setPatient, onSubmit }) {
  return (
    <div className="container">
      <h2>مشخصات بیمار</h2>
      <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
        <div className="form-group">
          <label>نام بیمار</label>
          <input 
            type="text" 
            required 
            value={patient.name} 
            onChange={(e) => setPatient({...patient, name: e.target.value})}
            placeholder="مثال: علی رضایی" 
          />
        </div>
        <div className="form-group">
          <label>سن بیمار</label>
          <input 
            type="number" 
            required 
            value={patient.age} 
            onChange={(e) => setPatient({...patient, age: e.target.value})}
            placeholder="۷۵" 
          />
        </div>
        <div className="form-group">
          <label>وضعیت یا نیازهای خاص</label>
          <input 
            type="text" 
            value={patient.condition} 
            onChange={(e) => setPatient({...patient, condition: e.target.value})}
            placeholder="نیاز به انسولین، مراقبت ویژه..." 
          />
        </div>
        <button type="submit">ثبت و ورود به پنل مراقبت</button>
      </form>
    </div>
  );
}