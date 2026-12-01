function moveOnce(target,frames,duration){
 if(!target.animate||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 target.getAnimations().forEach(a=>a.cancel());
 target.animate(frames,{duration,easing:"cubic-bezier(.22,.72,.24,1)"});
}
