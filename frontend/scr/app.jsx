import React, {useEffect, useState} from "react";

export default function App(){
  const [msg, setMsg] = useState("loading...");
  useEffect(()=>{
    fetch("/api/hello").then(r=>r.json()).then(j=>setMsg(j.message)).catch(()=>setMsg("fetch failed"));
  },[]);
  return <div style={{fontFamily:"sans-serif", padding:20}}>
    <h1>My App</h1>
    <p>Backend says: {msg}</p>
  </div>;
}