import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Component/Home';
import Profile from './Component/Profile';
import Task from './Component/Task';
import Attendance from './Component/Attendance';
import Holidays from './Component/Holidays';
import Leave from './Component/Leave';
import Calendar from './Component/Calendar';
import './App.css';
// import Dashboard from './Content/Dashboard';
import Layout from './Component/Layout';

function App() {
  return (
    <div className="main">
      <Router>
        <Layout/> 
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/profile' element={<Profile />} />
          <Route path='/task' element={<Task />} />
          <Route path='/attendance' element={<Attendance />} />
          <Route path='/holiday' element={<Holidays />} />
          <Route path='/leave' element={<Leave />} />
          <Route path='/calendar' element={<Calendar />} />
          {/* <Route path='/layout' element={<Layout />} /> */}
        </Routes>
      </Router>
      {/* <Dashboard /> */}
    </div>
  );
}

export default App;