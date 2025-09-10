import React from 'react'
import { HiDocumentDuplicate } from "react-icons/hi";
import { RiSignalTowerLine } from "react-icons/ri";

const Leave = () => {
  return (
    <div className='total' id='leave'>
          <div className="join-one">
              <div className="leave-head">
              <h3 className='heading'><span><HiDocumentDuplicate /></span>My Recent Leaves</h3>
            </div>
            <div className="leave-body">
              <h3 className='heading'><span><RiSignalTowerLine /></span>Emp Leaves</h3>
            </div>
          </div>
    </div>
  )
}

export default Leave