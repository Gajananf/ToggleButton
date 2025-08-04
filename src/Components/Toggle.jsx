import React, { useState } from "react";
import './Toggle.css';

export const Toggle =()=>{
    const [isOn,setIsOn]=useState(false);
    const handleBtn=()=>{
        setIsOn(!isOn);
    }
    const Condition =(isOn)?"ON":"OFF";

    return(
        <>
        <div className="Main-T"  onClick={handleBtn}>
            <div className={`switch ${Condition}`}>
                <span className="Text">{Condition}</span>
            </div>
        </div>
        </>
    );
}