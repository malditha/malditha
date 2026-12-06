export function createQueue(){return {nextId:1,items:[]};}
export function enqueue(state,message){
 if(typeof message!=="string"||!message.trim()||message.trim().length>120)throw new Error("Use 1–120 characters");
 if(state.items.length>=5)throw new Error("Queue full: dismiss a message first");
 return {nextId:state.nextId+1,items:[...state.items,{id:state.nextId,message:message.trim()}]};
}
export function dismiss(state,id){return {...state,items:state.items.filter(x=>x.id!==id)};}
export function current(state){return state.items[0]??null;}
