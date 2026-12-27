const $=id=>document.getElementById(id);
const show=id=>{document.querySelectorAll('section').forEach(s=>s.classList.toggle('on',s.id===id));scrollTo(0,0)};
const M={rose:'Roses, because I love you.',lily:'Lilies, for how gentle and creative you are.',sun:'A sunflower, because you make my days brighter and make me laugh.'};
let made=false;
function bouquet(){
  if(made)return;
  if(!window.THREE){$('note').textContent='The flowers couldn’t load. Check your connection and reload.';return}
  made=true;
  const T=THREE,el=$('art'),W=el.clientWidth,H=Math.min(500,Math.round(innerHeight*.65));
  const R=new T.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,1.5));R.setSize(W,H);el.style.height=H+'px';el.appendChild(R.domElement);
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(40,W/H,.1,100);
  cam.position.set(0,1,Math.max(14,7/(.364*W/H)));cam.lookAt(0,.3,0);
  scene.add(new T.HemisphereLight(0xffffff,0x442244,.7));
  const sun=new T.DirectionalLight(0xffffff,.55);sun.position.set(5,6,4);sun.intensity=.85;scene.add(sun);
  const rim=new T.PointLight(0xff9ec4,.8,30);rim.position.set(-6,2,-3);scene.add(rim);
  R.shadowMap.enabled=innerWidth>600;sun.castShadow=true;sun.shadow.bias=-.002;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6});
  const all=new T.Group();scene.add(all);
  const mat=c=>new T.MeshStandardMaterial({color:c,side:T.DoubleSide,roughness:.55});
  const petal=(w,l,curl,cup,m,pt)=>{
    const g=new T.PlaneGeometry(1,1,6,8),p=g.attributes.position;
    for(let i=0;i<p.count;i++){const t=p.getY(i)+.5,x=p.getX(i)*w*Math.pow(Math.sin(Math.PI*(.08+t*(pt?.92:.78))),pt||.5);p.setXYZ(i,x,t*l,curl*t*t+cup*x*x)}
    const col=[];for(let i=0;i<p.count;i++){const v=.55+.55*Math.min(p.getY(i)/l,1);col.push(v,v*(.92+.08*v),v)}
    g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();const pm=m.clone();pm.vertexColors=true;return new T.Mesh(g,pm)};
  const ring=(f,n,off,tilt,a)=>{for(let k=0;k<n;k++){const h=new T.Group(),p=petal(...a);p.rotation.x=tilt;h.rotation.z=off+k*2*Math.PI/n;h.add(p);f.add(h)}};
  const ball=(f,r,c,x,y,z,sz)=>{const b=new T.Mesh(new T.SphereGeometry(r,16,12),mat(c));b.position.set(x,y,z);b.scale.z=sz||1;f.add(b)};
  const rod=(to,from,r,c,parent)=>{const c3=new T.QuadraticBezierCurve3(from,new T.Vector3(to.x*.2,to.y*.4-.5,to.z*.2),to);parent.add(new T.Mesh(new T.TubeGeometry(c3,16,r,6),mat(c)))};
  const make={
    rose(f){const m=mat(0xffffff),d=mat(0xf4efe2);ring(f,6,0,.45,[.95,.9,-.15,.7,m]);ring(f,5,.5,.9,[.85,.8,-.05,.9,m]);ring(f,4,1,1.2,[.65,.7,.05,1.3,d]);ring(f,3,.3,1.45,[.45,.6,.05,2,d])},
    lily(f){const m=mat(0xfff0f4),n=mat(0xf6b8cd);ring(f,3,0,.75,[.6,1.5,-.7,1.1,m,.9]);ring(f,3,1.05,.95,[.5,1.4,-.6,1.1,n,.9]);
      for(let k=0;k<5;k++){const x=Math.cos(k*1.26)*.3,y=Math.sin(k*1.26)*.3;rod(new T.Vector3(x,y,.95),new T.Vector3(),.015,0x9bb865,f);ball(f,.06,0xa85a1c,x,y,.95)}},
    sun(f){const m=mat(0xffc21a),n=mat(0xf0a000);ring(f,18,0,.12,[.34,1.45,.05,1,n,.8]);ring(f,18,.17,.3,[.32,1.25,.05,1,m,.8]);ball(f,.6,0x4a2a14,0,0,.08,.4);
      for(let i=1;i<60;i++){const r=.07*Math.sqrt(i),a=i*2.4;ball(f,.04,0x7a4a1e,r*Math.cos(a),r*Math.sin(a),.32-r*r*.25)}}};
  const heads=[];
  [['sun',0,1.5,1.8],['rose',-1.6,1,1],['rose',1.6,.9,1],['rose',0,-.2,2],['lily',-1.3,2.7,.2],['lily',1.4,2.6,.2],['rose',0,3.3,-.9],['rose',-2.1,2,-.9],['lily',2.2,1.8,-.9],['rose',-1,1.8,-2],['lily',1,1.6,-2],['sun',0,2.4,-1.9],['rose',-1.9,.6,-.6],['rose',1.9,.5,-.6],['lily',-2.4,1.2,.2],['rose',2.5,1,0],['sun',-1.5,3,-1.4],['rose',1.3,3.3,-1.2],['rose',-.7,.3,1.5],['rose',.8,.4,1.5],['lily',0,3.9,-1.3]].forEach(addFlower);
  function addFlower([k,x,y,z],i){
    const f=new T.Group(),pos=new T.Vector3(x,y,z);make[k](f);f.position.copy(pos);f.lookAt(x*1.6,y+.8,z+4);f.userData.k=k;f.scale.setScalar(0);all.add(f);heads.push(f);
    rod(pos,new T.Vector3(-x*.25,-3.6,-z*.2),.045,0x3f7a50,all);
    const lf=petal(.6,1.7,.4,.8,mat(0x4f8f5c),.8);lf.position.set(x*.45,y*.3-.6,z*.4-.2);lf.rotation.z=-x*.55+(i%2?.3:-.3);all.add(lf);
  }
  // animals
  const part=(g,c,x,y,z,sx,sy,sz)=>{const b=new T.Mesh(new T.SphereGeometry(1,20,14),mat(c));b.position.set(x,y,z);b.scale.set(sx,sy,sz);g.add(b);return b};
  const eyes=(g,x,y,z)=>[-x,x].forEach(a=>part(g,0x111111,a,y,z,.06,.06,.06));
  const penguin=g=>{part(g,0x26304f,0,0,0,.5,.68,.45);part(g,0xffffff,0,-.08,.17,.37,.52,.34);part(g,0x26304f,0,.6,0,.38,.36,.36);[-1,1].forEach(a=>{part(g,0xffffff,a*.13,.63,.27,.15,.16,.1);part(g,0x26304f,a*.52,0,0,.1,.42,.2).rotation.z=a*.6;part(g,0xf59a23,a*.2,-.68,.2,.17,.08,.25)});eyes(g,.13,.66,.38);part(g,0xf59a23,0,.53,.39,.1,.07,.17)};
  const capy=g=>{part(g,0x9a6a3f,0,0,-.15,.55,.48,.72);part(g,0xa9774a,0,.42,.4,.38,.36,.4);part(g,0x7d5433,0,.33,.74,.27,.22,.2);[-1,1].forEach(a=>{part(g,0x7d5433,a*.27,.77,.25,.1,.13,.07);part(g,0x3a2416,a*.09,.4,.93,.035,.03,.03);part(g,0x7d5433,a*.3,-.45,.2,.14,.2,.14);part(g,0x7d5433,a*.3,-.45,-.5,.14,.2,.14);part(g,0xf59ab0,a*.25,.36,.7,.08,.05,.04)});eyes(g,.22,.54,.7);part(g,0xf59a23,0,.84,.4,.14,.12,.14)};
  const lines={penguin:['A penguin brought you a pebble. That means I choose you.','Waddle you do tonight? Talk to me, please.','This penguin says you’re cute. I agree.'],capy:['This capybara wants you to rest and drink water.','Capybara cuddle, sent from me.','Calm like a capybara. That’s how I feel with you.']};
  const pets=[[penguin,'penguin',-2.8,5.9,0],[capy,'capy',0,6.3,0],[penguin,'penguin',2.8,5.9,0],[capy,'capy',-2.8,-5,0],[penguin,'penguin',0,-5.4,0],[capy,'capy',2.8,-5,0]].map(([fn,k,x,y,z],i)=>{const g=new T.Group();fn(g);g.scale.setScalar(.8);g.position.set(x,y,z);g.userData={pet:k,y,i,hop:0,n:0};scene.add(g);return g});
  const hearts=[],sh=new T.Shape();sh.moveTo(0,-.3);sh.bezierCurveTo(-.6,.1,-.3,.55,0,.22);sh.bezierCurveTo(.3,.55,.6,.1,0,-.3);
  const hg=new T.ExtrudeGeometry(sh,{depth:.12,bevelEnabled:false});
  const burst=()=>{for(let i=0;i<18;i++){const h=new T.Mesh(hg,mat(i%2?0xe0245e:0xff8fb3));h.position.set((Math.random()-.5)*5,-3-Math.random()*2,2);h.scale.setScalar(.4+Math.random()*.5);scene.add(h);hearts.push(h)}};
  $('hug').onclick=()=>{burst();$('note').textContent='Sending you a big hug.'};
  let extra=0;
  $('add').onclick=()=>{if(extra>=15){$('note').textContent='The bouquet is full, just like my heart.';return}
    addFlower([['rose','lily','sun'][extra%3],(Math.random()-.5)*5,Math.random()*3.5,Math.random()*2-.8],extra++);
    const n=heads[heads.length-1];n.userData.born=performance.now();all.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true})};
  const fall=[];for(let i=0;i<24;i++){const p=petal(.25,.32,.1,1,mat(i%2?0xe0567a:0xfff0f4));p.position.set((Math.random()-.5)*7,Math.random()*9-3.5,(Math.random()-.5)*5);scene.add(p);fall.push(p)}
  for(let i=0;i<34;i++){const a=i*2.4,r=1.2+Math.sqrt(i/34)*2,x=r*Math.cos(a),y=1.5+r*Math.sin(a)*.85,z=-1.2-Math.random();
    const l=petal(.45,1.3,.3,1,mat(i%2?0x5fa06c:0x7fb58a),.8);l.position.set(x*.8,y*.85,z);l.rotation.z=Math.atan2(y-1.5,x)-Math.PI/2;all.add(l);
    if(i%2)for(let k=0;k<6;k++)ball(all,.075,0xffffff,x+Math.random()*.6-.3,y+Math.random()*.6-.3,z+.8+Math.random()*.4)}
  [-1,1].forEach(a=>{const loop=new T.Mesh(new T.TorusGeometry(.42,.11,8,32),mat(0xe0567a));loop.scale.y=.55;loop.position.set(a*.45,-2.7,.85);loop.rotation.z=a*.35;all.add(loop);
    const tail=petal(.3,1.3,.1,.5,mat(0xe0567a),.3);tail.position.set(0,-2.75,.85);tail.rotation.z=Math.PI+a*.4;all.add(tail)});
  ball(all,.2,0xc81f45,0,-2.7,.92);
  const lace=new T.Mesh(new T.CylinderGeometry(1.8,.45,2.6,18,1,true,Math.PI/2,Math.PI),mat(0xf7b9cc));lace.position.y=-2.05;all.add(lace);
  const wrap=new T.Mesh(new T.CylinderGeometry(1.25,.35,2.3,9,1,true),mat(0xf3e3c8));wrap.position.y=-2.2;all.add(wrap);
  const tie=new T.Mesh(new T.TorusGeometry(.65,.1,8,32),mat(0xe0567a));tie.rotation.x=Math.PI/2;tie.position.y=-2.7;all.add(tie);
  all.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});
  let downY=0,tip=0,down=null,moved=0,spin=0,t0=performance.now();
  const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  el.onpointerdown=e=>{down=e.clientX;downY=e.clientY;moved=0;el.setPointerCapture(e.pointerId)};
  el.onpointermove=e=>{if(down===null)return;const d=e.clientX-down;down=e.clientX;moved+=Math.abs(d)+Math.abs(e.clientY-downY);spin+=d*.01;tip=Math.max(-.4,Math.min(.6,tip+(e.clientY-downY)*.006));downY=e.clientY};
  el.onpointercancel=()=>down=null;
  el.onpointerup=e=>{down=null;if(moved>6)return;
    const b=el.getBoundingClientRect(),ray=new T.Raycaster();
    ray.setFromCamera(new T.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),cam);
    let o=(ray.intersectObjects([...heads,...pets],true)[0]||{}).object;
    while(o&&!o.userData.k&&!o.userData.pet)o=o.parent;
    if(!o)return burst();
    const u=o.userData;
    if(u.pet){u.hop=1;$('note').textContent=lines[u.pet][u.n++%3]}else $('note').textContent=M[u.k]};
  (function loop(now){
    const t=((now||t0)-t0)/1000;
    pets.forEach(g=>{const u=g.userData;g.position.y=u.y+(still?0:Math.sin(t*1.4+u.i)*.25)+Math.sin(u.hop*Math.PI)*.7;g.rotation.y=(still?0:Math.sin(t*.8+u.i)*.5)+u.hop*Math.PI*2;u.hop=Math.max(u.hop-.018,0)});
    for(let i=hearts.length-1;i>=0;i--){const h=hearts[i];h.position.y+=.07;h.rotation.y+=.05;if(h.position.y>6){scene.remove(h);hearts.splice(i,1)}}
    heads.forEach((f,i)=>{const b=f.userData.born,a=still?1:Math.min(Math.max(b?(performance.now()-b)/900:(t-i*.12)/.9,0),1);f.scale.setScalar(1-Math.pow(1-a,3))});
    all.rotation.y=spin+(still?0:Math.sin(t*.6)*.35);
    all.rotation.x=tip;
    if(!still)fall.forEach((p,i)=>{p.position.y-=.012+i%4*.003;p.rotation.x+=.02;p.rotation.y+=.015;if(p.position.y<-4)p.position.y=5});
    R.render(scene,cam);requestAnimationFrame(loop)})();
}
// picture, caption
const PHOTOS=[['299386bd-59a1-4406-ad31-c2edfe33815b.mp4','Us'],['a858f425-8e6b-4172-a38e-48bcb5f0f15a.jfif','My favorite smile'],['204972fa-9c01-405f-835c-ec9b80b341b4.jfif','Missing this'],['9044a1c3-3b60-4d34-afa2-244811868231.jfif','I will give you more']];
document.querySelectorAll('.pics').forEach((pg,i)=>PHOTOS.slice(i*2,i*2+2).forEach(([src,cap])=>{
  const d=document.createElement('div'),p=document.createElement('div');d.className='shot';
  if(/\.(mp4|webm)$/i.test(src)){const v=document.createElement('video');Object.assign(v,{src,controls:true,playsInline:true,preload:'metadata'});v.style.cssText='width:100%;height:100%;min-height:0;object-fit:cover';v.onclick=e=>e.stopPropagation();p.style.cssText='display:block;overflow:hidden';p.append(v)}else if(src)p.style.backgroundImage=`url(${src})`;else p.textContent='our photo ♥';
  d.append(p,cap);pg.append(d)}));
const leaves=[...document.querySelectorAll('.leaf')];let page=0;
const book=$('book');let busy=false;
const copy=(i,cls)=>{const c=leaves[i].cloneNode(true);c.classList.remove('turned');if(cls)c.classList.add(cls);c.style.zIndex='';c.inert=false;return c};
const left=i=>{book.querySelector(':scope>.leftpage')?.remove();if(i<0)return;const c=copy(i,'leftpage');c.onclick=e=>{if(!e.target.closest('video'))turn(page-1)};book.append(c)};
const settle=()=>{leaves.forEach((l,i)=>{l.style.zIndex=leaves.length-i;l.classList.toggle('turned',i<page);l.inert=i!==page});left(page-1);busy=false};
const turn=n=>{
  n=Math.max(0,Math.min(leaves.length-1,n));
  if(n===page){if(!n){book.classList.remove('spread');settle()}return}
  if(busy)return;
  const fwd=n>page,i=fwd?page:n,old=page;page=n;book.classList.toggle('spread',n>0);
  if(Math.abs(n-old)>1||matchMedia('(prefers-reduced-motion:reduce)').matches)return settle();
  busy=true;
  const sheet=document.createElement('div');sheet.className='sheet';sheet.append(copy(i,'front'),copy(i,'verso'));book.append(sheet);
  if(fwd)leaves[i].classList.add('turned');else left(i-1);
  const k=['rotateY(0deg)','rotateY(-90deg) translateZ(2px)','rotateY(-180deg)'];
  sheet.animate({transform:fwd?k:[...k].reverse()},{duration:1100,easing:'cubic-bezier(.45,.05,.25,1)',fill:'forwards'}).onfinish=()=>{settle();sheet.remove()};
};
leaves.forEach(l=>l.onclick=e=>{if(!e.target.closest('button,video'))turn(page+1)});
$('next').onclick=()=>turn(page+1);$('prev').onclick=()=>turn(page-1);turn(0);
const lp=document.querySelector('.letterpage'),fit=()=>{if(!lp.clientHeight)return;let n=18;lp.style.fontSize=n+'px';while(lp.scrollHeight>lp.clientHeight&&n>9)lp.style.fontSize=(n-=.5)+'px'};
document.fonts.ready.then(fit);addEventListener('resize',fit);
let sx=null;$('book').addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});
$('book').addEventListener('touchend',e=>{if(sx===null)return;const d=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(d)>40&&!e.target.closest('video'))turn(page+(d<0?1:-1))},{passive:true});
$('give').onclick=()=>{show('c');bouquet()};
$('back').onclick=()=>{turn(0);show('a')};
