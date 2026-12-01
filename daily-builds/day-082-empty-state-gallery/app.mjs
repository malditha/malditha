import {states,chooseState,filterItems} from "./states.mjs";
let items=[],failed=false;
const search=document.querySelector("#search"),panel=document.querySelector("#panel"),status=document.querySelector("#status");
function render(){
const id=chooseState({failed,items,query:search.value});panel.replaceChildren();
const heading=document.createElement("h2");heading.id="state-title";
if(id==="content"){heading.textContent="Sample collection";panel.append(heading);const ul=document.createElement("ul");for(const item of filterItems(items,search.value)){const li=document.createElement("li");li.textContent=item;ul.append(li);}panel.append(ul);status.textContent=ul.children.length+" sample items shown";return;}
const state=states.find(x=>x.id===id);heading.textContent=state.title;
const p=document.createElement("p");p.textContent=state.body;
const button=document.createElement("button");button.textContent=state.action;
button.onclick=()=>{if(id==="first-use")items=["Sketchbook","Reading list","Project notes"];if(id==="no-results")search.value="";if(id==="error")failed=false;render();search.focus();};
panel.append(heading,p,button);status.textContent=state.title;
}
search.oninput=render;document.querySelector("#empty").onclick=()=>{items=[];failed=false;search.value="";render();};
document.querySelector("#fail").onclick=()=>{failed=true;render();};render();
