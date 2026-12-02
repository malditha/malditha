export const initialState=()=>({phase:"idle",requestId:0});
export function transition(state,event){
 if(event.type==="start")return {phase:"loading",requestId:state.requestId+1};
 if(!["success","failure","cancel"].includes(event.type))throw new Error("Unknown event");
 if(state.phase!=="loading"||event.requestId!==state.requestId)return state;
 return {phase:{success:"success",failure:"error",cancel:"cancelled"}[event.type],requestId:state.requestId};
}
