import React from 'react'
import Home from '../Component/Home'
import Task from '../Component/Task'
import Attendance from '../Component/Attendance'
import Holidays from '../Component/Holidays'
import Leave from '../Component/Leave'
import Calendar from '../Component/Calendar'
import Profile from '../Component/Profile'
import Layout from '../Component/Layout'

const Dashboard = () => {
  return (
    <div className='dashboard ' >
        {/* <Home/> */}
        {/* <Layout/> */}
      
        <Profile/>
        <Task/>
        <Attendance/>
        <Holidays/>
        <Leave/>
        <Calendar/>

        {/* <div>
          <div className='dashboard-container'>

            <Profile/>
            <Task/>
            <Attendance/>
          </div>
          <div className='dashboard-container'>
            <Holidays/>
            <Leave/>
            <Calendar/> 
          </div>
          
        </div> */}

        
    </div>
  )
}

export default Dashboard