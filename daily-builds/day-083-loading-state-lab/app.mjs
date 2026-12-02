import {initialState,transition} from "./model.mjs";
let state=initialState(),timer;
const start=document.querySelector("#start"),cancel=document.querySelector("#cancel"),result=document.querySelector("#result"),title=document.querySelector("#result-title"),detail=document.querySelector("#detail"),visual=document.querySelector("#visual"),status=document.querySelector("#status");
const copy={idle:["Ready","Choose an outcome and start."],loading:["Loading sample items","The request is pending. You can cancel it."],success:["Sample items ready","Sketchbook · Reading list · Project notes"],error:["Simulation failed","No data changed. Choose an outcome and try again."],cancelled:["Request cancelled","The pending timer was stopped. You can start again."]};
function render(){const pending=state.phase==="loading";start.disabled=pending;cancel.disabled=!pending;result.setAttribute("aria-busy",String(pending));title.textContent=copy[state.phase][0];detail.textContent=copy[state.phase][1];status.textContent=copy[state.phase].join(". ");visual.className=pending?"skeleton":"";}
start.onclick=()=>{state=transition(state,{type:"start"});const requestId=state.requestId;const type=document.querySelector("#outcome").value;render();timer=setTimeout(()=>{state=transition(state,{type,requestId});render();},Number(document.querySelector("#delay").value));};
cancel.onclick=()=>{clearTimeout(timer);state=transition(state,{type:"cancel",requestId:state.requestId});render();start.focus();};
render();
