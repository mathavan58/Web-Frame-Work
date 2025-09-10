import React from 'react'
import { FaUsersCog } from "react-icons/fa";

const Holidays = () => {
  return (
    <div className='both' id='holiday'>
         <div className="new">
              <h3 className='coder'><span><FaUsersCog /></span>Upcoming Holidays</h3>
            </div>
            <div className="boxes">
                <div className="round">
                    <div className="round-one">GJ</div>
                </div>
                <div className="connect">
                    <p style={{margin:"0px"}}>Gandhi jayanthi (1 day)</p>
                    <p style={{margin:"0px"}}>2/10/2025</p>
                </div>
            </div>
    </div>
  )
}

export default Holidays