export const states = [
{id:"first-use",title:"Your collection starts here",body:"Add a sample item to see how the collection works.",action:"Add sample",kind:"empty"},
{id:"no-results",title:"No matching items",body:"Clear the search to see every sample item.",action:"Clear search",kind:"search"},
{id:"error",title:"Items could not load",body:"This simulated error leaves your sample data unchanged.",action:"Retry",kind:"error"}
];
export function filterItems(items,query){return items.filter(x=>x.toLowerCase().includes(query.trim().toLowerCase()));}
export function chooseState({failed,items,query}){if(failed)return "error";if(!items.length)return "first-use";return filterItems(items,query).length?"content":"no-results";}
