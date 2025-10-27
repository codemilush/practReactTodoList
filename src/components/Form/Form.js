import { useState } from "react";
import "./Form.css";

function Form(props) {
    const [value, setValue] =  useState("")
  return (
   <form className="form" onSubmit={e=>{
    e.preventDefault();
    props.putToDo(value);
    setValue('')
   }}>
    <input type="text" placeholder="введите текст....." className="input" value={value} onChange={e  => setValue(e.target.value)}/>
   </form>
  );
}

export default Form;
