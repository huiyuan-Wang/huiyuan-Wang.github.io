(() => {
  'use strict';
  const root = document.getElementById('research-atlas');
  if (!root) return;
  const navy='#163e69', teal='#087e80', ink='#425970', grey='#758ba0', pale='#d4e0e8', gold='#b4661c';
  const clamp=x=>Math.max(0,Math.min(1,x)), ease=x=>{x=clamp(x);return x*x*(3-2*x);};
  const mix=(a,b,t)=>a+(b-a)*t;
  const points=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
  function stroke(c,pts,color,width=1,dash=[]) {
    c.beginPath(); c.setLineDash(dash); c.strokeStyle=color; c.lineWidth=width;
    pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.stroke(); c.setLineDash([]);
  }
  function fill(c,pts,color) {
    c.beginPath(); pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
    c.closePath(); c.fillStyle=color; c.fill();
  }
  function mark(c,x,y,r,col,outline=false) {
    c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fillStyle=col; c.fill();
    if(outline){c.strokeStyle='#fff';c.lineWidth=1.4;c.stroke();}
  }
  function label(c,s,x,y,align='left',color=ink,math=false) {
    c.font=math?'italic 15px Georgia,serif':'12px -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif';
    c.fillStyle=color; c.textAlign=align; c.textBaseline='middle'; c.fillText(s,x,y);
  }
  function wash(c,y0,y1) {
    const g=c.createLinearGradient(0,y0,0,y1);
    g.addColorStop(0,'rgba(15,139,143,.20)');g.addColorStop(1,'rgba(15,139,143,.015)');return g;
  }
  function brace(c,x,top,bottom,color) {
    stroke(c,[[x,top],[x,bottom]],color,1.35);
    [top,bottom].forEach(y=>stroke(c,[[x-3.5,y],[x+3.5,y]],color,1.35));
  }
  function calibration(c,w,t) {
    const x0=10, x1=w-103, cut=.51, x=q=>mix(x0,x1,q), gap=35;
    const yc=q=>47-14*q+4*Math.sin(7*q-.45)+2.5*Math.sin(12*q);
    const yt=q=>yc(q)+gap+43*ease((q-cut)/.45);
    const shift=ease((t-.18)/.43), effect=ease((t-.63)/.22);
    const curve=(fn,start=0)=>points(110,p=>{const q=mix(start,1,p);return [x(q),fn(q)];});
    const post=curve(q=>yc(q)+gap*shift,cut);
    const bx=x(.21),by=yc(.21);
    stroke(c,[[x(cut),24],[x(cut),143]],'#98adbd',1,[3,4]);
    label(c,'Intervention',x(cut),12,'center');
    fill(c,[...curve(yc),...curve(q=>yc(q)+gap).reverse()],'rgba(113,145,167,.042)');
    c.save();c.globalAlpha=effect;
    fill(c,[...post,...curve(yt,cut).reverse()],'#f9e9d3');c.restore();
    stroke(c,curve(yc),grey,1.8);stroke(c,curve(yt),navy,2.35);
    label(c,'Control',x1+10,yc(1),'left',ink);
    label(c,'Treated',x1+10,yt(1),'left',navy);
    brace(c,bx,by+3,by+gap-3,ink);label(c,'g',bx-8,by+gap/2,'right',ink,true);
    c.save();c.globalAlpha=ease(t/.12);
    stroke(c,post,teal,2,[5,4]);
    if(shift>.33) {
      const sx=x(.76),sy=yc(.76),end=sy+gap*shift-4;
      stroke(c,[[sx,sy+4],[sx,end]],teal,1.25);
      stroke(c,[[sx-3.5,end-4],[sx,end],[sx+3.5,end-4]],teal,1.25);
      if(shift>.91)label(c,'−g',sx+6,sy+gap/2,'left',teal,true);
    }
    c.restore();c.save();c.globalAlpha=ease((shift-.78)/.22);
    label(c,'Counterfactual',x1+10,yc(1)+gap,'left',teal);c.restore();
    c.save();c.globalAlpha=effect;
    brace(c,x1-7,yc(.98)+gap+3,yt(.98)-3,gold);
    label(c,'Effect',x1+10,yc(1)+gap+22,'left',gold);c.restore();
    stroke(c,[[x0,145],[x1,145]],pale);
    label(c,'Before',x(.255),160,'center');label(c,'After',x(.755),160,'center');
  }
  function summaries(c,w,t) {
    const small=w<350, join=w*.425, x0=w*.545, x1=w-12, y0=138;
    const sites=[[3,8],[7,10],[8,12]], gap=Math.min(10,w*.023);
    const px=p=>mix(x0,x1,p), py=(p,s,n)=>y0-84*Math.pow(p/(s/n),s)*Math.pow((1-p)/(1-s/n),n-s);
    label(c,'Successes / trials',8,14);label(c,'Relative likelihood',(x0+x1)/2,14,'center');
    sites.forEach(([s,n],i)=>{
      const y=46+i*39, start=join-(small?25:37), u=ease((t-.075*i)/.42);
      const path=p=>[mix(start,join,p),mix(y,85,ease(p))];
      stroke(c,points(45,path),'#a5bdca',1.35);
      for(let j=0;j<n;j++) {
        const xx=10+Math.max(0,(w-325)*.16)+(j%6)*gap, yy=y-5+Math.floor(j/6)*10;
        mark(c,xx,yy,Math.min(3.5,.37*gap),j<s?teal:'#cad7e0');
      }
      label(c,s+'/'+n,start-6,y,'right',navy);
      if(u>0&&u<1) {
        stroke(c,points(14,p=>path(Math.max(0,u-.23+.23*p))),teal,2);
        mark(c,...path(u),3.6,teal,true);
      }
    });
    const arrival=ease((t-.5)/.30);
    mark(c,join,85,5,navy,true);
    stroke(c,[[join+6,85],[x0-5,85]],grey,1.1);
    stroke(c,[[x0-10,81],[x0-5,85],[x0-10,89]],grey,1.1);
    stroke(c,[[x0,40],[x0,y0],[x1,y0]],'#afc3d0');
    const plot=(s,n)=>points(130,p=>[px(p),py(p,s,n)]);
    sites.forEach(([s,n])=>stroke(c,plot(s,n),'#b4c6d3',1.15));
    c.save();c.globalAlpha=arrival;
    const pooled=plot(18,30);
    fill(c,pooled,wash(c,48,y0)); stroke(c,pooled,navy,2.3);
    stroke(c,[[px(.6),54],[px(.6),y0]],teal,1.15,[3,4]);
    mark(c,px(.6),54,3.8,teal,true); label(c,'18/30',px(.6),39,'center',navy);
    label(c,'0.6',px(.6),153,'center',teal);c.restore();
    label(c,'0',x0,153,'center');label(c,'1',x1,153,'center');label(c,'p',px(.30),153,'center',ink,true);
  }
  function descent(c,w,t) {
    const left=12,right=w-14,base=142,xx=x=>mix(left,right,x/2.5),yy=y=>base-y*105;
    const train=x=>.59*Math.max(1-x,0)**2;
    const test=x=>x<=1?.18+.7*Math.exp(-x/.2)+.15*x*x+.66*Math.exp(-(((x-1)/.13)**2)):.14+(.85+.7*Math.exp(-5))*Math.exp(-(x-1)/.24);
    const at=(x,f)=>[xx(x),yy(f(x))], curve=(a,b,f)=>points(160,u=>at(mix(a,b,u),f));
    stroke(c,[[left,27],[left,base],[right,base]],pale);
    stroke(c,[[xx(1),25],[xx(1),base]],'#a7b9c7',1,[3,4]);
    label(c,'Interpolation threshold',xx(1),12,'center');
    label(c,'Model capacity',right,160,'right');
    const front=2.5*ease(t/.9);
    stroke(c,curve(0,2.5,train),grey,1.6,[5,4]);
    stroke(c,curve(0,2.5,test),'#bfd2d9',1.5);
    if(front>1)fill(c,[[xx(1),base],...curve(1,front,test),[xx(front),base]],wash(c,32,base));
    stroke(c,curve(0,Math.min(front,1),test),navy,2.4);
    if(front>1)stroke(c,curve(1,front,test),teal,2.4);
    if(front<2.5)mark(c,...at(front,test),4,front>1?teal:navy,true);
    else mark(c,...at(1,test),3.8,navy,true);
    label(c,'Test error',right-1,109,'right',teal);
    label(c,'Training error',left+31,160,'left',ink);
    stroke(c,[[left,160],[left+25,160]],grey,1.6,[5,4]);
  }
  // Integrating tangents of fixed length preserves the intrinsic metric.
  function roll(c,w,t) {
    const n=192, ia=13, ib=ia+128, half=1.29;
    const unfold=ease((t-.29)/.30)*(1-ease((t-.72)/.28));
    const fold=1-unfold, section=[[0,0]], dt=3*Math.PI/n;
    for(let i=0;i<n;i++) {
      const a=(i+.5)*dt, r=.54+.135*a, tangent=fold*(a+Math.atan2(r,.135)-.98-2*Math.PI);
      const ds=dt*Math.hypot(.135,r), [x,z]=section[i];
      section.push([x+ds*Math.cos(tangent),z+ds*Math.sin(tangent)]);
    }
    const project=(i,v)=>{
      const [x,z]=section[i];
      return [x+.74*v,-.89*z+.43*v-.12*x];
    };
    const bounds=section.flatMap((_,i)=>[project(i,half),project(i,-half)]);
    const axis=j=>[Math.min(...bounds.map(p=>p[j])),Math.max(...bounds.map(p=>p[j]))];
    const [l,r]=axis(0), [top,bottom]=axis(1);
    const scale=Math.min((w-30)/(r-l),158/(bottom-top));
    const xy=(i,v)=>{const [x,y]=project(i,v);return [w/2+(x-(l+r)/2)*scale,84+(y-(top+bottom)/2)*scale];};
    const bands=12,tiles=[];
    for(let i=0;i<n;i+=2) {
      const dx=section[i+2][0]-section[i][0],dz=section[i+2][1]-section[i][1];
      const light=.5+.5*(dx*.72-dz*.69)/Math.hypot(dx,dz);
      for(let k=0;k<bands;k++){
        const v=half*(2*k/bands-1),v2=v+half*2/bands;
        const u=i/n, shade=.13+.55*light+.12*(1-k/bands);
        const col=[mix(17,10,u),mix(60,134,u),mix(107,139,u)].map(x=>Math.round(mix(x,251,shade)));
        tiles.push({depth:v-.74*section[i+1][0]+.55*section[i+1][1],i,k,col:'rgb('+col.join(',')+')',
          p:[xy(i,v),xy(i+2,v),xy(i+2,v2),xy(i,v2)]});
      }
    }
    tiles.sort((a,b)=>a.depth-b.depth).forEach(({i,k,p,col})=>{
      fill(c,p,col);stroke(c,[...p,p[0]],col,.75);
      stroke(c,[p[0],p[1]],'rgba(255,255,255,.55)',.65);
      if(i%8===0)stroke(c,[p[0],p[3]],'rgba(255,255,255,.60)',.8);
      if(k===bands-1)stroke(c,[p[3],p[2]],navy,1.1);
    });
    const v=half, a=xy(ia,v),b=xy(ib,v);
    const route=section.slice(ia,ib+1).map((_,j)=>xy(ia+j,v));
    stroke(c,[a,b],'#fff',3.2,[3,3]);stroke(c,[a,b],navy,1.55,[3,3]);
    stroke(c,route,'#fffbf1',4.4);stroke(c,route,'#ce7621',2.5);
    const progress=ease(t/.31);
    if(progress>0&&progress<1)mark(c,...route[Math.round(progress*(ib-ia))],4,'#cf721c',true);
    for(const [p,s] of [[a,'A'],[b,'B']]){
      mark(c,...p,4.1,navy,true);
      const tx=p[0]+(s==='A'?-13:13),ty=p[1]-6;
      mark(c,tx,ty,8.6,'rgba(255,255,255,.95)');label(c,s,tx,ty,'center',navy,true);
    }
  }
  const scenes=[calibration,summaries,descent,roll];
  const durations=[4800,3600,4100,6500];
  let current=null;
  const players=Array.from(root.querySelectorAll('.research-figure'),(figure,i)=>{
    const canvas=figure.querySelector('canvas'), button=figure.querySelector('button');
    const c=canvas.getContext('2d'), title=button.textContent.trim();
    let elapsed=0, then=0, request=0, phase=1;
    function render(t) {
      const w=canvas.clientWidth, h=canvas.clientHeight;
      phase=t;
      if(!w||!h)return;
      const ratio=Math.min(window.devicePixelRatio||1,3);
      if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
        canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
      }
      c.setTransform(ratio,0,0,ratio,0,0);c.clearRect(0,0,w,h);
      c.lineJoin=c.lineCap='round'; scenes[i](c,w,t);
    }
    function stop(reset) {
      cancelAnimationFrame(request);request=0;then=0;
      if(reset){elapsed=0;render(1);}
      button.classList.remove('is-playing');
      button.setAttribute('aria-label',(elapsed?'Resume':'Play')+' animation. '+title);
    }
    function animate(now) {
      if(then)elapsed+=Math.min(now-then,85);
      then=now;
      if(elapsed>=durations[i]){stop(true);current=null;return;}
      render(elapsed/durations[i]);request=requestAnimationFrame(animate);
    }
    const player={stop,render:()=>render(phase)};
    button.addEventListener('click',()=>{
      if(request){stop(false);return;}
      if(current&&current!==player)current.stop(true);
      current=player;
      button.classList.add('is-playing');button.setAttribute('aria-label','Pause animation. '+title);
      request=requestAnimationFrame(animate);
    });
    new ResizeObserver(player.render).observe(canvas); render(1);return player;
  });
  root.querySelectorAll('details').forEach(topic=>topic.addEventListener('toggle',()=>{
    if(current){current.stop(true);current=null;}
    if(!topic.open)requestAnimationFrame(()=>players.forEach(p=>p.render()));
  }));
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&current)current.stop(false);});
})();
