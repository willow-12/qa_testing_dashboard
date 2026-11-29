import React from "react"
import ReactDOM from"react-dom"
ReactDOM.render(whatdoiwannarender,wheredoiwannarender)
console.log("QA Testing Dashboard is ready!");
const form = document.querySelector("form");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    console.log("Login button clicked!");
});
function validateEmail(){
    
}
