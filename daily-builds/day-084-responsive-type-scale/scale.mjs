export function fluidType(min,max,from=320,to=1280){
 for(const n of [min,max,from,to])if(!Number.isFinite(n))throw new TypeError("Use finite numbers");
 if(min<12||max>96||max<min||from<240||to>3840||to<=from)throw new RangeError("Invalid type or viewport range");
 const slope=(max-min)/(to-from), intercept=min-slope*from;
 return {min,max,from,to,slope,intercept,css:`clamp(${min/16}rem, calc(${Number((intercept/16).toFixed(6))}rem + ${Number((slope*100).toFixed(6))}vw), ${max/16}rem)`};
}
export function sizeAt(scale,width){if(!Number.isFinite(width)||width<0)throw new RangeError("Invalid width");return Math.min(scale.max,Math.max(scale.min,scale.intercept+scale.slope*width));}
