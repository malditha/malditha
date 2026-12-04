const modifiers=["Ctrl","Alt","Shift","Meta"];
export function normalizeShortcut(value){
 if(typeof value!=="string")throw new TypeError("Shortcut must be text");
 const parts=value.split("+").map(x=>x.trim());if(parts.some(x=>!x))throw new Error("Use modifier+key");
 const key=parts.pop();const aliases={ctrl:"Ctrl",control:"Ctrl",alt:"Alt",shift:"Shift",meta:"Meta",cmd:"Meta",command:"Meta"};
 const mods=parts.map(x=>aliases[x.toLowerCase()]);if(mods.some(x=>!x)||new Set(mods).size!==mods.length)throw new Error("Invalid or duplicate modifier");
 if(!/^[a-z0-9]$/i.test(key)&&!["Enter","Escape","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(key))throw new Error("Unsupported key");
 return [...modifiers.filter(x=>mods.includes(x)),key.length===1?key.toUpperCase():key].join("+");
}
export function validateMappings(rows){
 if(!Array.isArray(rows)||rows.length>50)throw new Error("Use up to 50 mappings");
 const seen=new Map();return rows.map((row,index)=>{if(!row||typeof row.action!=="string"||!row.action.trim()||row.action.trim().length>80)throw new Error("Action must contain 1–80 characters");
 const shortcut=normalizeShortcut(row.shortcut);const conflict=seen.has(shortcut)?seen.get(shortcut):null;if(conflict===null)seen.set(shortcut,index+1);
 return {action:row.action.trim(),shortcut,conflictWith:conflict};});
}
