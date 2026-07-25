const element = React.createElement("h1",{className:"ari",id:"hel" , style:{color:"blue", fontSize : "30px" , backgroundColor : "pink"}},"hello world");
// ReactDOM.render(element ,document.getElementById("root"));
const element1 = React.createElement("h2",{},"hello arihant");

const div = React.createElement("div",{},[element , element1]);

const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(element);
// root.render(element1);

root.render(div);