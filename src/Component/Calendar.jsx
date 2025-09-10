import React from 'react'
import { MdCalendarMonth } from "react-icons/md";
import { FaCalendarAlt } from "react-icons/fa";
import { FaRegBell } from "react-icons/fa6";

const Calendar = () => {
    
  return (
    <div className='calendar' id='calendar'>
        <div className="calendar-head">
              <h3 className='cal'><span><MdCalendarMonth /></span>Calendar</h3>
              <p id='cale'><span  id='btn-new'><FaCalendarAlt /></span><span  id='btn-new1'><FaRegBell /></span></p>
        </div>
        <div className="three-box">
            <div className="new-one">
                <div className="added-one">
                    Today
                </div>
                <div className="added-one">
                    Back
                </div>
                <div className="added-one">
                    Next
                </div>
            </div>
            <div className="new-two">
                September 2025
            </div>
            <div className="new-three">
                <div className="create-one1">
                    Month
                </div>
                <div className="create-one">Week</div>
                <div className="create-one">Day</div>
                <div className="create-one">Agenda</div>
            </div>
        </div>
        <table border={"2px"} id='table'>
            <thead>
                <tr>
                <th>Sun</th>
                <th>Mon</th>
                <th>Tue</th>
                <th>Wed</th>
                <th>Thu</th>
                <th>Fri</th>
                <th>Sat</th>
            </tr>
            </thead>
           <tbody>
             <tr>
                <td>31</td>
                <td>01</td>
                <td>02</td>
                <td>03</td>
                <td>04</td>
                <td>05</td>
                <td>06</td>
            </tr>
             <tr>
                <td>07</td>
                <td>08</td>
                <td>09</td>
                <td>10</td>
                <td>11</td>
                <td>12</td>
                <td>13</td>
            </tr>
             <tr>
                <td>14</td>
                <td>15</td>
                <td>16</td>
                <td>17</td>
                <td>18</td>
                <td>19</td>
                <td>20</td>
            </tr>
             <tr>
                <td>21</td>
                <td>22</td>
                <td>23</td>
                <td>24</td>
                <td>25</td>
                <td>26</td>
                <td>27</td>
            </tr>
             <tr>
                <td>29</td>
                <td>30</td>
                <td style={{backgroundColor:"GrayText"}}>01</td>
                <td style={{backgroundColor:"GrayText"}}>02</td>
                <td style={{backgroundColor:"GrayText"}}>03</td>
                <td style={{backgroundColor:"GrayText"}}>04</td>
                <td style={{backgroundColor:"GrayText"}}>05</td>
            </tr>
           </tbody>
        </table>
    </div>
  )
}

export default Calendar



// // import React, { useState, useEffect } from 'react';
// // import './Calendar.css'; // We'll create this CSS file next

// // const Calendar = () => {
// //     const [currentDate, setCurrentDate] = useState(new Date());
// //     const [daysInMonth, setDaysInMonth] = useState([]);
// //     const [monthName, setMonthName] = useState('');
// //     const [year, setYear] = useState('');

// //     const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
// //     const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// //     useEffect(() => {
// //         generateCalendarDays(currentDate);
// //     }, [currentDate]);

// //     const generateCalendarDays = (date) => {
// //         const year = date.getFullYear();
// //         const month = date.getMonth(); // 0-indexed
// //         setMonthName(months[month]);
// //         setYear(year);

// //         const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 for Sunday
// //         const lastDayOfLastMonth = new Date(year, month, 0).getDate(); // Last day of previous month
// //         const daysInCurrentMonth = new Date(year, month + 1, 0).getDate(); // Number of days in current month

// //         const newDaysInMonth = [];

// //         // Fill in leading empty days (from previous month)
// //         for (let i = firstDayOfMonth - 1; i >= 0; i--) {
// //             newDaysInMonth.push({
// //                 day: lastDayOfLastMonth - i,
// //                 isCurrentMonth: false,
// //             });
// //         }

// //         // Fill in current month days
// //         for (let i = 1; i <= daysInCurrentMonth; i++) {
// //             newDaysInMonth.push({
// //                 day: i,
// //                 isCurrentMonth: true,
// //                 isToday: i === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear(),
// //             });
// //         }

// //         // Fill in trailing empty days (from next month) to complete weeks
// //         const remainingCells = 42 - newDaysInMonth.length; // 6 weeks * 7 days
// //         for (let i = 1; i <= remainingCells; i++) {
// //             newDaysInMonth.push({
// //                 day: i,
// //                 isCurrentMonth: false,
// //             });
// //         }

// //         setDaysInMonth(newDaysInMonth);
// //     };

// //     const goToPrevMonth = () => {
// //         setCurrentDate(prevDate => {
// //             const newDate = new Date(prevDate.getFullYear(), prevDate.getMonth() - 1, 1);
// //             return newDate;
// //         });
// //     };

// //     const goToNextMonth = () => {
// //         setCurrentDate(prevDate => {
// //             const newDate = new Date(prevDate.getFullYear(), prevDate.getMonth() + 1, 1);
// //             return newDate;
// //         });
// //     };

// //     return (
// //         <div className="calendar-container">
// //             <div className="calendar-header">
// //                 <button onClick={goToPrevMonth} className="nav-button">&lt;</button>
// //                 <h2 id="currentMonthYear">{monthName} {year}</h2>
// //                 <button onClick={goToNextMonth} className="nav-button">&gt;</button>
// //             </div>
// //             <div className="calendar-weekdays">
// //                 {daysOfWeek.map(day => <div key={day}>{day}</div>)}
// //             </div>
// //             <div className="calendar-days" id="calendarDays">
// //                 {daysInMonth.map((dayData, index) => (
// //                     <div
// //                         key={index}
// //                         className={`calendar-day ${dayData.isCurrentMonth ? '' : 'empty'} ${dayData.isToday ? 'today' : ''}`}
// //                     >
// //                         {dayData.day}
// //                     </div>
// //                 ))}
// //             </div>
// //         </div>
// //     );
// // };

// // export default Calendar;

// import React, { useState } from "react";
// import { Calendar } from 'primereact/calendar';

// export default function Calendar() {
//     const [date, setDate] = useState(null);

//     return (
//         <div className="card flex justify-content-center">
//             <Calendar value={date} onChange={(e) => setDate(e.value)} inline showWeek />
//         </div>

//     )
// }
     