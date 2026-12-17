import React , {Component, useState} from 'react'

const Libraryui = ({onhandleEvent}) => {

const handlenameChange = (e) =>
{
  console.log ("name change");
}

const [items, setItems] = useState ([]);

  return (
    <div>
       <p>Hello from the Subfolder2 Component!</p>
       <input type="text" placeholder="UserCode"  onChange={handlenameChange}/>
       <div> <br/> </div>
       <button type="button">Submit User Code</button>
       <div> <br/> </div>

       
       <button onClick = {() => onhandleEvent(5)} > +5</button>
       <button onClick = {() => onhandleEvent(-5)}> -5 </button>
       <div> <br/> </div>
       
     </div>  
   );
};
export default Libraryui;