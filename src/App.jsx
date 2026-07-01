import React, { useState } from 'react';
import Auth from './components/Auth';
import PatientForm from './components/PatientForm';
import Dashboard from './components/Dashboard';

export default function App() {
  const [screen, setScreen] = useState('login'); 
  const [patient, setPatient] = useState({ name: '', age: '', condition: '' });

  return (
    <div className="app-wrapper">
      {screen === 'login' && (
        <Auth onLogin={() => setScreen('patientForm')} />
      )}

      {screen === 'patientForm' && (
        <PatientForm 
          patient={patient} 
          setPatient={setPatient} 
          onSubmit={() => setScreen('dashboard')} 
        />
      )}

      {screen === 'dashboard' && (
        <Dashboard 
          patient={patient} 
          onLogout={() => {
            setPatient({ name: '', age: '', condition: '' });
            setScreen('patientForm');
          }} 
        />
      )}
    </div>
  );
}