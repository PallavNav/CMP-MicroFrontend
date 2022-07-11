/** @format */
/**
 * @author Nav Pallav
 * @Refactored Nav Pallav (From .js to .tsx)
 * @description Dashboard code goes here
 * @additionalNotes Dashboard code goes here
 */


import Loader from "../../components/loader/Loader";
import React, {useState} from 'react'

function Dashboard() {
    const [loading, setLoading] = useState(true);
  return (
    <>
        <div>
            <h2 className="pdl-2">CMP Dashboard1</h2>
        </div>   
    </>
  )
}

export default Dashboard
