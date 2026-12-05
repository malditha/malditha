import {validateTitle,closeOutcome} from "./model.mjs";
const dialog=document.querySelector("#editor"),opener=document.querySelector("#open"),input=document.querySelector("#title"),error=document.querySelector("#error"),saved=document.querySelector("#saved-title"),status=document.querySelector("#status");let title="Sample project";
function close(reason){dialog.close(closeOutcome(reason));}
opener.onclick=()=>{input.value=title;error.textContent="";input.removeAttribute("aria-invalid");dialog.showModal();input.focus();input.select();};
document.querySelector("#form").onsubmit=e=>{e.preventDefault();const result=validateTitle(input.value);if(!result.ok){error.textContent=result.message;input.setAttribute("aria-invalid","true");input.focus();return;}title=result.title;saved.textContent=title;close("save");};
document.querySelector("#cancel").onclick=()=>close("cancel");
dialog.addEventListener("cancel",e=>{e.preventDefault();close("escape");});
dialog.addEventListener("close",()=>{status.textContent=dialog.returnValue==="saved"?"Title saved locally.":"Draft discarded.";opener.focus();});
