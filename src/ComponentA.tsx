import { useState, createContext } from "react";
import ComponentB from "./ComponentB";

//createContext stop from prop-drilling for e.g: ComponentA is provider component and ComponentD is consumer component.

export const UserContext=createContext('');
function ComponentA() {

    const[user, setUser]=useState('Arhama')

  return (
    <div className="p-3 border m-5">
      <p className="text-3xl font-semibold ">ComponentA</p>
      <p>{`Hey ${user}`}</p>
     <UserContext.Provider  value={user}>
      <ComponentB />
      </UserContext.Provider>

    </div>
  );
}
export default ComponentA;
