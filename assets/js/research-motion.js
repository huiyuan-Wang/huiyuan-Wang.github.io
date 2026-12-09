(() => {
  // Visual references: Lipsitch et al. (2010), Epidemiology 21:383–388;
  // Calibration: Sofer et al. (2016), Statistical Science 31:348–361, Sections 2.1–2.2.
  // Bernoulli sufficiency: https://stat210a.berkeley.edu/fall-2025/reader/sufficiency.html
  // Belkin et al. (2019), PNAS, Fig. 1, doi:10.1073/pnas.1903070116;
  // Tenenbaum et al. (2000), Science 290:2319–2323, Fig. 3.
  // All curves except the exact Bernoulli likelihoods are teaching schematics.
  const root=document.getElementById('research-motion-page');
  const button=root.querySelector('#classic-play');
  const canvases=['control','sufficient','descent','roll'].map(n=>root.querySelector('#classic-'+n));
  const contexts=canvases.map(c=>c.getContext('2d'));
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let playing=!reduced.matches,elapsed=reduced.matches?10.5:0,previous=0,fontSize=12,colors={};
  const TAU=Math.PI*2,clamp=x=>Math.max(0,Math.min(1,x)),mix=(a,b,p)=>a+(b-a)*p;
  const ease=x=>{x=clamp(x);return x*x*(3-2*x);};
  const noise=i=>{const x=Math.sin(i*127.1+19.7)*43758.5453;return x-Math.floor(x);};
  function palette(){root.querySelectorAll('.classic-swatch').forEach(e=>colors[e.dataset.color]=getComputedStyle(e).color);fontSize=12;}
  function line(c,pts,col,width=1,alpha=1,dash=[]){c.save();c.globalAlpha=alpha;c.strokeStyle=col;c.lineWidth=width;c.lineJoin='round';c.lineCap='round';c.setLineDash(dash);c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke();c.restore();}
  function fill(c,pts,col,alpha=1){c.save();c.globalAlpha=alpha;c.fillStyle=col;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fill();c.restore();}
  function dot(c,x,y,r,col,alpha=1,hollow=false){c.save();c.globalAlpha=alpha;c.fillStyle=col;c.strokeStyle=col;c.lineWidth=1.1;c.beginPath();c.arc(x,y,r,0,TAU);hollow?c.stroke():c.fill();c.restore();}
  function glow(c,x,y,r=3,alpha=1){dot(c,x,y,r*3,colors.accent,.07*alpha);dot(c,x,y,r*1.8,colors.accent,.16*alpha);dot(c,x,y,r,colors.accent,alpha);}
  function text(c,s,x,y,align='left',col=colors.muted,alpha=1){c.save();c.globalAlpha=alpha;c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';c.font=fontSize+'px system-ui,sans-serif';c.fillText(s,x,y);c.restore();}
  function box(c,x,y,w,h){c.save();c.fillStyle=colors.surface;c.strokeStyle=colors.edge;c.lineWidth=1;c.beginPath();c.roundRect(x,y,w,h,6);c.fill();c.stroke();c.restore();}
  function arrow(c,a,b,col,alpha=1){line(c,[a,b],col,1,alpha);const q=Math.atan2(b[1]-a[1],b[0]-a[0]);line(c,[[b[0]-5*Math.cos(q-.5),b[1]-5*Math.sin(q-.5)],b,[b[0]-5*Math.cos(q+.5),b[1]-5*Math.sin(q+.5)]],col,1,alpha);}
  function begin(i){const c=contexts[i],w=canvases[i].clientWidth;c.clearRect(0,0,w,276);return[c,w];}
  function control(t){
    const[c,w]=begin(0),x0=24,x1=w-58,yt=44,yb=188,cut=.56,xc=mix(x0,x1,cut),gap=28;
    const ending=1-ease((t-12.5)/1.5),reveal=ease((t-.8)/1.4)*ending;
    const shift=ease((t-4.2)/3),cfAlpha=ease((t-3.6)/.6)*ending,effectAlpha=ease((t-7.6)/1.1)*ending;
    fill(c,[[x0,yt],[xc,yt],[xc,yb],[x0,yb]],colors.accent,.055);
    line(c,[[x0,yt],[x0,yb],[x1,yb]],colors.edge);
    line(c,[[xc,yt-8],[xc,yb]],colors.edge,1,1,[3,4]);
    text(c,'Outcome',x0,14);text(c,'Intervention',xc,28,'center',colors.ink);
    if(w>=310){text(c,'Pre-intervention',mix(x0,xc,.5),yb+17,'center');text(c,'Post-intervention',mix(xc,x1,.5),yb+17,'center');}else{[['Before',mix(x0,xc,.5)],['After',mix(xc,x1,.5)]].forEach(([label,x])=>{text(c,label,x,yb+14,'center');text(c,'intervention',x,yb+28,'center');});}
    const yControl=q=>85+6*Math.sin(q*5.5)+10*q;
    const yTreated=q=>yControl(q)+gap+20*ease((q-cut)/.3);
    const make=f=>Array.from({length:91},(_,i)=>{const q=i/90;return[mix(x0,x1,q),f(q)];});
    const a=make(yControl),b=make(yTreated);
    line(c,a,colors.muted,1.7,.9,[5,4]);line(c,b,colors.accent,2.2);
    const preQ=.24,preX=mix(x0,x1,preQ),preY=yControl(preQ);
    line(c,[[preX,preY],[preX,preY+gap]],colors.accent,1.3,reveal);
    [preY,preY+gap].forEach(y=>line(c,[[preX-4,y],[preX+4,y]],colors.accent,1.3,reveal));
    text(c,'g',preX-9,preY+gap/2,'right',colors.ink,reveal);
    text(c,'Baseline gap g',x0,241,'left',colors.ink,reveal);
    // Canvas y increases downward: +gap is a downward shift in outcome space.
    const counterfactual=Array.from({length:56},(_,i)=>{const q=mix(cut,1,i/55);return[mix(x0,x1,q),yControl(q)+gap*shift];});
    line(c,counterfactual,colors.counterfactual,2.3,cfAlpha,[2,4]);
    const sq=.78,sx=mix(x0,x1,sq),sy=yControl(sq);
    if(shift>.3){arrow(c,[sx,sy+3],[sx,sy+gap*shift-3],colors.counterfactual,cfAlpha);if(shift>.98)text(c,'−g',sx+9,sy+gap*shift/2,'left',colors.ink,cfAlpha);}
    const ey0=yControl(1)+gap,ey1=yTreated(1),ex=x1+10;
    line(c,[[ex,ey0],[ex,ey1]],colors.ink,1.4,effectAlpha);
    [ey0,ey1].forEach(y=>line(c,[[ex-4,y],[ex+4,y]],colors.ink,1.4,effectAlpha));
    const mid=(ey0+ey1)/2,rail=w-10;
    line(c,[[ex+5,mid],[rail,mid],[rail,222],[w-60,222]],colors.edge,1,effectAlpha);
    text(c,'Calibrated effect',w-10,241,'right',colors.ink,effectAlpha);
    if(t<3.5){const q=.05+.42*clamp(t/3.5),x=mix(x0,x1,q);glow(c,x,yTreated(q),2.8);}
  }
  const sites=[{n:8,s:3},{n:10,s:7},{n:12,s:8}];
  function ll(p,s,n){return s*Math.log(p)+(n-s)*Math.log1p(-p);}
  function likelihood(p,s,n){const peak=ll(s/n,s,n);return Math.exp(ll(p,s,n)-peak);}
  function sufficient(t){
    const[c,w]=begin(1),centers=[w*.16,w*.50,w*.84],boxW=Math.min(78,w*.25),top=27;
    const arrival=ease((t-4.0)/1.3)*(1-ease((t-12.4)/1.6));
    const convergence=[w*.5,140];
    centers.forEach((x,i)=>{
      const data=sites[i];text(c,'Site '+String.fromCharCode(65+i),x,13,'center');box(c,x-boxW/2,top,boxW,61);
      for(let k=0;k<data.n;k++){const px=x-22+(k%4)*14,py=top+15+Math.floor(k/4)*14;dot(c,px,py,2.5,k<data.s?colors.accent:colors.muted,k<data.s?.9:.6,k>=data.s);}
      text(c,data.s+' / '+data.n,x,104,'center',colors.ink);
      const a=[x,116],b=[convergence[0]+(i-1)*12,convergence[1]-6];line(c,[a,b],colors.edge,1);
      const p=(t-1.2-i*.35)/2.6;if(p>=0&&p<=1){const u=ease(p);for(let k=10;k>=0;k--){const q=clamp(u-k*.025);dot(c,mix(a[0],b[0],q),mix(a[1],b[1],q),2,colors.accent,.5*(1-k/11));}glow(c,mix(a[0],b[0],u),mix(a[1],b[1],u),3);}
    });
    text(c,arrival>.15?'18 / 30':'Successes / trials',w/2,149,'center',colors.ink);
    const x0=30,x1=w-21,y0=247,h=71;
    line(c,[[x0,174],[x0,y0],[x1,y0]],colors.edge,1);
    text(c,'Relative likelihood',x0,167);text(c,'p',x1+8,y0,'left');text(c,'0',x0,y0+15,'center');text(c,'1',x1,y0+15,'center');
    const points=(s,n)=>Array.from({length:151},(_,j)=>{const p=.001+.998*j/150;return[mix(x0,x1,p),y0-h*likelihood(p,s,n)];});
    sites.forEach(({s,n})=>line(c,points(s,n),colors.muted,1,.23));
    const pooled=points(18,30);line(c,pooled,colors.muted,3.5,.5*arrival,[5,4]);line(c,pooled,colors.accent,2.1,arrival);
    const active=(t*.12)%1;const cp=.15+.7*active;
    if(arrival>.5)glow(c,mix(x0,x1,cp),y0-h*likelihood(cp,18,30),2,arrival*.8);
    if(w>=310)text(c,arrival>.5?'Pooled likelihood':'Local likelihoods',x1,167,'right',colors.ink);
  }
  // Smooth qualitative illustration, not an empirical risk estimate.
  function testRisk(x){return x<=1?.18+.7*Math.exp(-x/.2)+.15*x*x+.66*Math.exp(-(((x-1)/.13)**2)):.14+(.85+.7*Math.exp(-5))*Math.exp(-(x-1)/.24);}
  function trainRisk(x){return x<1?.57*(1-x)**2:0;}
  function descent(t){
    const[c,w]=begin(2),x0=30,x1=w-22,y0=210,h=139,xmax=2.5,xx=x=>mix(x0,x1,x/xmax),yy=y=>y0-h*y;
    text(c,'Prediction risk',x0,14);const threshold=xx(1);
    line(c,[[x0,42],[x0,y0],[x1,y0]],colors.edge);
    line(c,[[threshold,43],[threshold,y0]],colors.muted,1,.6,[3,4]);text(c,'Interpolation threshold',threshold,32,'center');
    const test=Array.from({length:251},(_,i)=>[xx(i/100),yy(testRisk(i/100))]);
    const train=Array.from({length:251},(_,i)=>[xx(i/100),yy(trainRisk(i/100))]);
    line(c,test,colors.accent,1.4,.20);line(c,train,colors.muted,1.6,.8,[5,4]);
    const progress=clamp(t/10.7),xp=.02+2.46*progress;
    line(c,test.filter(([x])=>x<=xx(xp)),colors.accent,2.4);
    glow(c,xx(xp),yy(testRisk(xp)),3.2);dot(c,xx(xp),yy(trainRisk(xp)),2.4,colors.muted);
    if(w>=310){text(c,'Underparameterized',mix(x0,threshold,.5),230,'center');text(c,'Overparameterized',mix(threshold,x1,.5),230,'center');}else{[['Under-',mix(x0,threshold,.5)],['Over-',mix(threshold,x1,.5)]].forEach(([label,x])=>{text(c,label,x,226,'center');text(c,'parameterized',x,240,'center');});}
    text(c,'Model capacity',w/2,264,'center',colors.ink);
  }
  // Isometric unfolding of a generalized cylinder. Every small segment
  // retains its length while its tangent angle is progressively straightened.
  const thetaMin=.6*Math.PI,thetaMax=3.6*Math.PI,segments=180;
  const theta=i=>mix(thetaMin,thetaMax,i/segments);
  const radius=a=>.28+.11*a;
  const angle0=(thetaMin+thetaMax)/2+Math.atan2(radius((thetaMin+thetaMax)/2),.11);
  const lengths=Array.from({length:segments},(_,i)=>{const a=theta(i+.5);return Math.hypot(radius(a),.11)*(thetaMax-thetaMin)/segments;});
  const indexA=16,indexB=136;
  function crossSection(fold){const pts=[[0,0]];for(let i=0;i<segments;i++){const a=theta(i+.5),phi=fold*(a+Math.atan2(radius(a),.11)-angle0),last=pts.at(-1),ds=lengths[i];pts.push([last[0]+ds*Math.cos(phi),last[1]+ds*Math.sin(phi)]);}return pts;}
  function swissRoll(t){
    const[c,w]=begin(3);const unfold=ease((t-5.6)/4.2)*(1-ease((t-12)/2)),fold=1-unfold;
    const cross=crossSection(fold),vmax=1.55;
    function projectRaw(i,v){const[x,z]=cross[Math.max(0,Math.min(segments,Math.round(i)))];return[x*.94+v*.44,-z*.84+v*.67-x*.15];}
    const corners=cross.flatMap((_,i)=>[projectRaw(i,-vmax),projectRaw(i,vmax)]);
    const minX=Math.min(...corners.map(p=>p[0])),maxX=Math.max(...corners.map(p=>p[0])),minY=Math.min(...corners.map(p=>p[1])),maxY=Math.max(...corners.map(p=>p[1]));
    const scale=Math.min((w-58)/(maxX-minX),184/(maxY-minY)),cx=(minX+maxX)/2,cy=(minY+maxY)/2;
    const point=(i,v)=>{const p=projectRaw(i,v);return[w/2+(p[0]-cx)*scale,133+(p[1]-cy)*scale];};
    const patches=[];
    for(let i=0;i<segments;i+=5)for(let j=0;j<10;j++){
      const v=-vmax+j*vmax/5,dv=vmax/5;
      patches.push({depth:cross[i][1]*.55+cross[i][0]*.18-v*.7,p:[point(i,v),point(i+5,v),point(i+5,v+dv),point(i,v+dv)]});
    }
    patches.sort((a,b)=>a.depth-b.depth).forEach(p=>fill(c,p.p,colors.accent,.065));
    for(let j=0;j<=10;j++){const v=-vmax+j*vmax/5;line(c,cross.map((_,i)=>point(i,v)),colors.accent,.7,.35);}
    for(let i=0;i<=segments;i+=6)line(c,[point(i,-vmax),point(i,vmax)],colors.accent,.7,.3);
    for(let i=0;i<55;i++){const j=Math.round(noise(i+71)*segments),v=(noise(i+288)*2-1)*vmax,p=point(j,v);dot(c,...p,1.5,colors.muted,.45);}
    const v=.15,a=point(indexA,v),b=point(indexB,v);
    line(c,[a,b],colors.muted,1.4,.9,[4,4]);
    const route=Array.from({length:indexB-indexA+1},(_,k)=>point(indexA+k,v));
    line(c,route,colors.accent,2.4,.95);
    const progress=(t/4.6)%1,k=Math.round(progress*(route.length-1));
    for(let j=12;j>=0;j--){if(k-j<0)continue;dot(c,...route[k-j],2.0,colors.accent,.7*(1-j/13));}glow(c,...route[k],3.2);
    dot(c,...a,4,colors.accent);dot(c,...b,4,colors.accent);
    line(c,[[24,a[1]],[a[0]-7,a[1]]],colors.edge,1);text(c,'A',14,a[1],'center',colors.ink);
    line(c,[[b[0]+7,b[1]],[w-24,b[1]]],colors.edge,1);text(c,'B',w-14,b[1],'center',colors.ink);
    text(c,unfold>.96?'Unfolded 2D surface':unfold>.04?'Isometric unfolding':'A 2D surface embedded in 3D',w/2,254,'center',colors.ink);
    root.querySelector('#classic-note-4').textContent=unfold>.04?'Geodesic distance is preserved during unfolding.':'Close in ambient space, distant along the surface.';
  }
  function draw(){const t=elapsed%14;if(canvases[0].clientWidth>0){control(t);sufficient(t);descent(t);swissRoll(t);}root.dataset.phase=t.toFixed(2);}
  function size(){palette();const d=Math.min(devicePixelRatio||1,2);canvases.forEach((cv,i)=>{cv.width=Math.round(cv.clientWidth*d);cv.height=276*d;contexts[i].setTransform(d,0,0,d,0,0);});draw();}
  function setState(){button.textContent=playing?'Pause animations':'Play animations';button.setAttribute('aria-pressed',String(!playing));}
  button.addEventListener('click',()=>{playing=!playing;setState();});
  reduced.addEventListener('change',()=>{if(reduced.matches){playing=false;elapsed=10.5;setState();draw();}});
  new ResizeObserver(size).observe(root);
  new MutationObserver(()=>{palette();draw();}).observe(document.documentElement,{attributes:true,attributeFilter:['class','style','data-theme']});
  document.addEventListener('visibilitychange',()=>{previous=0;});
  function frame(now){if(previous&&playing&&!document.hidden)elapsed+=Math.min((now-previous)/1000,.08);previous=now;if(playing)draw();requestAnimationFrame(frame);}
  setState();size();requestAnimationFrame(frame);
})();
