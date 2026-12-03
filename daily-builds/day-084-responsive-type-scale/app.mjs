import {fluidType,sizeAt} from "./scale.mjs";
const form=document.querySelector("#controls"),width=document.querySelector("#width"),sample=document.querySelector("#sample"),output=document.querySelector("#output"),status=document.querySelector("#status");let scale;
function preview(){if(!scale)return;const w=Number(width.value),s=sizeAt(scale,w);sample.style.fontSize=s+"px";document.querySelector("#measurement").textContent=w+"px modeled viewport → "+s.toFixed(2)+"px font size";}
form.onsubmit=e=>{e.preventDefault();const d=new FormData(form);try{scale=fluidType(...["min","max","from","to"].map(k=>Number(d.get(k))));output.value="font-size: "+scale.css+";";status.textContent="CSS generated. Preview assumes a 16px root.";preview();}catch{status.textContent="Use sizes from 12 to 96px with maximum at least minimum; viewport range must increase from 240 to 3840px.";}};
width.oninput=preview;form.requestSubmit();
