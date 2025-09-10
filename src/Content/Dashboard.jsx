import React from 'react'
import Home from '../Component/Home'
import Task from '../Component/Task'
import Attendance from '../Component/Attendance'
import Holidays from '../Component/Holidays'
import Leave from '../Component/Leave'
import Calendar from '../Component/Calendar'
import Profile from '../Component/Profile'

const Dashboard = () => {
  return (
    <div className='dashboard'>
        {/* <Home/> */}
        <Profile/>
        <Task/>
        <Attendance/>
        <Holidays/>
        <Leave/>
        <Calendar/>
    </div>
  )
}

export default Dashboard