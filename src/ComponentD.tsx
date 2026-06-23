import React,{useContext} from "react";
import {UserContext} from './ComponentA';


function ComponentD(){

const user=useContext(UserContext);

return (
    <div className="p-4 border">
        <p className="text-3xl font-semibold">ComponentD</p>
        <p>{`Bye ${user}`}</p>
    </div>
)
};
export default ComponentD;