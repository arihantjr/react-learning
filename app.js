import React from "react";
import ReactDOM from "react-dom/client";

// const element = React.createElement("h1",{className:"ari",id:"hel" , style:{color:"blue", fontSize : "30px" , backgroundColor : "pink"}},"hello world");
// ReactDOM.render(element ,document.getElementById("root"));
// const element1 = React.createElement("h2",{},"hello arihant");

// const div = React.createElement("div",{},[element , element1]);
// const div = <h1>hello coder army</h1>

const age  =40;
const element3 = (
    <>
    <h1 id="ar" className = "ari">hello world</h1>
    <h2 style={{color:"blue" , backgroundColor : "lightgray"}}>hi this is arihant{age}</h2>
    </>
)
function App(){
    return (
        <>
        <h1>hello coder army</h1>
        <h2>i am doing great</h2>
        </>

    )
}



const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(element);
// root.render(element1);

root.render(
  <>
    <App />
    {element3}
  </>
);