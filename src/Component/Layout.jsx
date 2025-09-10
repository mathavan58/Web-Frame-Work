import React from 'react';
import { Link } from 'react-router-dom';
import { IoHome } from "react-icons/io5";
import { LiaUserLockSolid } from "react-icons/lia";
import { LuNotebookPen } from "react-icons/lu";
import { IoCalendarOutline } from "react-icons/io5";
import { AiOutlineFileDone } from "react-icons/ai";
import { FaPen } from "react-icons/fa";
import { PiCalendarSlashFill } from "react-icons/pi";


const Layout = () => {
  return (
    <div id='layout'>
      <Link to="/"><IoHome /></Link>
      <Link to="/profile"><LiaUserLockSolid /></Link>
      <Link to="/task"><LuNotebookPen /></Link>
      <Link to="/attendance"><AiOutlineFileDone /></Link>
      <Link to="/holiday"><PiCalendarSlashFill /></Link>
      <Link to="/leave"><FaPen /></Link>
      <Link to="/calendar"><IoCalendarOutline /></Link>
    </div>
  );
};

export default Layout;