import React from 'react';
import { Link } from 'react-router-dom';
import { IoHome } from "react-icons/io5";
import { LiaUserLockSolid } from "react-icons/lia";
import { LuNotebookPen } from "react-icons/lu";
import { IoCalendarOutline } from "react-icons/io5";
import { AiOutlineFileDone } from "react-icons/ai";
import { FaPen } from "react-icons/fa";
import { PiCalendarSlashFill } from "react-icons/pi";
import Dashboard from '../Content/Dashboard';
import Profile from './Profile';
import Task from './Task';
import Attendance from './Attendance';
import Holidays from './Holidays';
import Leave from './Leave';
import Calendar from './Calendar';

const Home = () => {
  return (
    <div id='home'>
          <Dashboard/>
    </div>
  );
};

export default Home;