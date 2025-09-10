import React, { useState } from 'react'
import { AiFillThunderbolt } from "react-icons/ai";
import { LuSunMedium } from "react-icons/lu";
import { GoMoon } from "react-icons/go";
import { FaUser } from "react-icons/fa";
import { MdCalendarMonth } from "react-icons/md";
import { FaBuildingUser } from "react-icons/fa6";
import { FaFileAlt } from "react-icons/fa";
import { BiSolidUserDetail } from "react-icons/bi";
import { FaUsersCog } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const [btn, setBtn] = useState(true)
  let navigation=useNavigate()
  let rotate=()=>{
    setBtn((tog)=>!tog)
  }
  let navuProfile=()=>{
      navigation("/profile")
  }
    let navuCalendar=()=>{
      navigation("/calendar")
  }
    let navuHoliday=()=>{
      navigation("/holiday")
  }
    let navuLeave=()=>{
      navigation("/leave")
  }
    let navuReport=()=>{
      navigation("/attendance")
  }
    let navuTask=()=>{
      navigation("/task")
  }
  return (
    <>
    
         <div className="box" id='profile'style={{backgroundColor:btn?"white":"black",
              color:btn?"rgb(46, 84, 63)":"white",
              }}>
            <div className="head-one"
            style={{backgroundColor:btn?"white":"black",
              borderBottom:btn?" 2px solid black":"2px solid white",
              borderRadius:"1px"
              }}
              >
              <h3 className='coder' 
              // style={{backgroundColor:btn?"white":"black",
              // color:btn?"rgb(46, 84, 63)":"white",
              // }}
              ><span style={{backgroundColor:btn?"white":"black",
              color:btn?"rgb(46, 84, 63)":"white",
              }}><AiFillThunderbolt /></span>Quick Access</h3>
              {/* <p id='sunmoon'><button id='btn'><span><LuSunMedium /></span></button><button id='btn1'><span><GoMoon /></span></button></p> */}
              {/* <button id='sunmoon'><span><LuSunMedium /></span><span><GoMoon /></span></button> */}
              <button id='sunmoon' onClick={rotate} style={{cursor:"pointer"}}>{btn?"🌞":"🌙"}</button>
            </div>
            <div className="collection" style={{backgroundColor:btn?"white":"black",
              color:btn?"rgb(46, 84, 63)":"white",
              }}>
              <div className="section" onClick={navuProfile} style={{backgroundColor:btn?"white":"black",
              color:btn?"white":"rgb(46, 84, 63)",
              boxShadow:btn?"box-shadow: -3px 0px 2px 2px gray":"box-shadow: -3px 0px 2px 2px white",
              }}>
                    <span style={{fontSize:"40px"}}><FaUser /></span>
                    <h4 id='look' >Profile</h4>
              </div>
              <div className="section" onClick={navuCalendar}>
                <span style={{fontSize:"40px"}}><MdCalendarMonth /></span>
                <h4 id='look'>Calendar</h4>
              </div>
              <div className="section" onClick={navuHoliday}><span style={{fontSize:"40px"}} ><FaBuildingUser /></span><h4 id='look'>Holiday</h4></div>
              <div className="section" onClick={navuLeave}><span style={{fontSize:"40px"}}><FaFileAlt /></span><h4 id='look'>Leave</h4></div>
              <div className="section" onClick={navuTask}><span style={{fontSize:"40px"}}><BiSolidUserDetail /></span><h4 id='look'>Task</h4></div>
              <div className="section" onClick={navuReport}><span style={{fontSize:"40px"}}><FaUsersCog /></span><h4 id='look'>My Report</h4></div>
            </div>
          </div>
    </>
  )
}

export default Profile