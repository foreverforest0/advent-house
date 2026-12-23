window.WrappedPlace=(view,navigate)=>{
  const photo=view.querySelector('img');
  const quiet=matchMedia('(prefers-reduced-motion: reduce)');
  const clamp=(n,m)=>Math.max(-m,Math.min(m,n));
  let drag=null;
  function tilt(dx,dy){
    if(quiet.matches)return;
    const x=clamp(dx,1),y=clamp(dy,1);
    photo.style.transform='perspective(1100px) translate3d('+(-x*1.35)+'%, '+(-y*1.35)+'%, 0) rotateY('+(x*6)+'deg) rotateX('+(-y*5)+'deg) scale(1.16)';
  }
  function neutral(){photo.style.transform='';}
  view.onpointerdown=e=>{
    if(e.button!==0||drag)return;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,w:view.clientWidth,h:view.clientHeight};
    view.setPointerCapture(e.pointerId);
  };
  view.onpointermove=e=>{
    if(drag?.id===e.pointerId){
      tilt((e.clientX-drag.x)/(drag.w*.34),(e.clientY-drag.y)/(drag.h*.34));
    }else if(!drag&&e.pointerType==='mouse'){
      const r=view.getBoundingClientRect();
      tilt((e.clientX-r.left-r.width/2)/(r.width/2),(e.clientY-r.top-r.height/2)/(r.height/2));
    }
  };
  view.onpointerup=e=>{
    if(drag?.id!==e.pointerId)return;
    const {x,y,w,h}=drag,dx=e.clientX-x,dy=e.clientY-y;
    drag=null;
    neutral();
    if(e.pointerType!=='mouse'&&Math.abs(dy)>Math.max(65,h*.1)&&Math.abs(dy)>Math.abs(dx)*1.8){navigate(dy<0?1:-1);return;}
  };
  view.onpointerleave=()=>{if(!drag)neutral();};
  view.onpointercancel=view.onlostpointercapture=()=>{drag=null;neutral();};
  view.onkeydown=e=>{
    const dir={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1,PageDown:1,PageUp:-1,Enter:1,Escape:-1}[e.key];
    if(!dir)return;
    e.preventDefault();e.stopPropagation();navigate(dir);
  };
};
