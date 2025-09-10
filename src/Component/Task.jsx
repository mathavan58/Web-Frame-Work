import React from 'react'
import { BiSolidPurchaseTag } from "react-icons/bi";
import { TbFileTextSpark } from "react-icons/tb";
import { TbCloudUp } from "react-icons/tb";
import { GiIcarus } from "react-icons/gi";
import { FaUserAltSlash } from "react-icons/fa";
import { FaWalking } from "react-icons/fa";
import { FaUserClock } from "react-icons/fa";
import { FaUsersSlash } from "react-icons/fa";

const Task = () => {
  return (
    <div className='task' id='task'>
        <div className="full">
            <div className="head-one">
              <h3 className='coder'><span><BiSolidPurchaseTag /></span>Task</h3>
            </div>
            <div className="task-box">
                <div className="count1">
                    <h2 className='num'>0</h2>
                    <h3 id='img' >Today Task <span><TbFileTextSpark /></span> </h3>
                </div>
                <div className="count2">
                    <h2 className='num'>0</h2>
                    <h3 id='img' >Yesterday Pending <span><TbCloudUp /></span> </h3>
                </div>
                <div className="count3">
                    <h2 className='num'>2</h2>
                    <h3 id='img' >Today Pending <span><GiIcarus /></span> </h3>
                </div>
            </div>
        </div>

         <div className="max">
               <div className="head-one">
              <h3 className='coder'><span><FaUsersSlash /></span>Leave</h3>
            </div>
            <div className="task-box">
                <div className="count1">
                    <h2 className='num'>24</h2>
                    <h3 id='img' >Total Leave <span><FaUserAltSlash /></span> </h3>
                </div>
                <div className="count2">
                    <h2 className='num'>0</h2>
                    <h3 id='img' >Leave Taken <span><FaWalking /></span> </h3>
                </div>
                <div className="count3">
                    <h2 className='num'>24</h2>
                    <h3 id='img' >Balance Leave <span><FaUserClock />  </span> </h3>
                </div>
            </div>
         </div>
    </div>
  )
}

export default Task