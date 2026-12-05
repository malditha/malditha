export function validateTitle(value){
 if(typeof value!=="string")return {ok:false,message:"Enter a title."};
 const title=value.trim();if(!title)return {ok:false,message:"Enter a title."};
 if(title.length>80)return {ok:false,message:"Use 80 characters or fewer."};
 return {ok:true,title};
}
export function closeOutcome(reason){if(!["save","cancel","escape"].includes(reason))throw new Error("Unknown close reason");return reason==="save"?"saved":"dismissed";}
