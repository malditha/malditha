export const rows=Object.freeze([
{id:1,name:"Sketchbook",category:"Design",status:"Active"},
{id:2,name:"Release notes",category:"Writing",status:"Draft"},
{id:3,name:"Palette study",category:"Design",status:"Draft"},
{id:4,name:"Queue demo",category:"Code",status:"Active"},
{id:5,name:"Form prototype",category:"Code",status:"Archived"},
{id:6,name:"Review checklist",category:"Writing",status:"Active"}
]);
export function filterRows(data,{query="",category="All",status="All"}={}){
 if(typeof query!=="string"||!["All","Design","Writing","Code"].includes(category)||!["All","Active","Draft","Archived"].includes(status))throw new Error("Invalid filter");
 const terms=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
 return data.filter(row=>(category==="All"||row.category===category)&&(status==="All"||row.status===status)&&terms.every(t=>row.name.toLowerCase().includes(t)));
}
