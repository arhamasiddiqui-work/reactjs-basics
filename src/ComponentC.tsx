import React,{useContext} from "react";
import {UserContext} from './ComponentA';
import ComponentD from "./ComponentD";

function ComponentC(){
const user=useContext(UserContext)

return (
    <div className="p-4 border">
        <p className="text-3xl font-semibold ">ComponentC</p>
        <p>{`Hello again ${user}`}</p>
        <ComponentD />
    </div>
)
};
export default ComponentC;