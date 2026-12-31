const departments=[
{id:"robotics",n:"01",name:"Robotics & Autonomous Systems",short:"ROBOTICS",desc:"Autonomous machines, robotics, sensing and intelligent physical systems.",color:"#63a8bc",bg:"#142a34",font:"'Barlow Condensed',sans-serif",room:"Robotics laboratory",mission:"Design and investigate robotic systems that sense, interpret and interact with their environments.",focus:["Robotic mechanisms","Autonomous navigation","Perception and sensing","Human-centred interaction"],studio:"Robotics integration bay"},
{id:"ai",n:"02",name:"Artificial Intelligence",short:"INTELLIGENCE",desc:"Machine learning, computer vision, intelligent tools and applied AI research.",color:"#9aa9df",bg:"#1a2037",font:"'Manrope',sans-serif",room:"Computational research suite",mission:"Explore practical artificial intelligence through careful experimentation, evaluation and transparent reporting.",focus:["Machine learning fundamentals","Computer vision","AI-assisted tools","Model evaluation"],studio:"Applied intelligence lab"},
{id:"aerospace",n:"03",name:"Aerospace Engineering",short:"AEROSPACE",desc:"Aerodynamics, aircraft concepts, flight systems and aerospace investigation.",color:"#b4c3ca",bg:"#252d34",font:"'Barlow Condensed',sans-serif",room:"Aerospace hangar",mission:"Study aerospace systems through research, conceptual design, simulation and evidence-led engineering.",focus:["Aerodynamics and flight","Aircraft systems","Aerospace materials","Simulation and analysis"],studio:"Aerospace design hangar"},
{id:"software",n:"04",name:"Software Engineering",short:"SOFTWARE",desc:"Software architecture, applications, simulation tools and engineering systems.",color:"#8fc39b",bg:"#1c3025",font:"'DM Mono',monospace",room:"Software studio",mission:"Build reliable software that makes complex engineering ideas understandable, useful and testable.",focus:["Web applications","Engineering software","System architecture","Developer tooling"],studio:"Software engineering studio"},
{id:"electronics",n:"05",name:"Electronics & Embedded Systems",short:"ELECTRONICS",desc:"Embedded computing, electronic design, sensors and connected devices.",color:"#d5b875",bg:"#332b1d",font:"'DM Mono',monospace",room:"Electronics test laboratory",mission:"Understand the electronic and embedded foundations that connect sensors, computation and physical systems.",focus:["Embedded programming","Sensors and instrumentation","Circuit fundamentals","Device integration"],studio:"Electronics and instrumentation lab"},
{id:"mechanical",n:"06",name:"Mechanical Engineering",short:"MECHANICAL",desc:"Mechanical design, mechanisms, CAD, materials and physical prototyping.",color:"#aeb9c6",bg:"#252c35",font:"'Barlow Condensed',sans-serif",room:"Mechanical workshop",mission:"Investigate physical design, mechanisms and manufacturing-aware engineering through iterative development.",focus:["CAD and design","Mechanisms","Materials and structures","Prototyping methods"],studio:"Mechanical design workshop"},
{id:"research",n:"07",name:"Research & Development",short:"RESEARCH",desc:"Technical research, feasibility studies, experiments and new concepts.",color:"#b4a9d8",bg:"#29263a",font:"'Manrope',sans-serif",room:"Research library",mission:"Turn questions into structured investigations, recording sources, assumptions, methods and conclusions.",focus:["Literature research","Feasibility studies","Experiment design","Technical writing"],studio:"Research and analysis suite"},
{id:"operations",n:"08",name:"Project Operations",short:"OPERATIONS",desc:"Project planning, technical documentation, systems thinking and coordination.",color:"#91b2c1",bg:"#1e2e37",font:"'DM Mono',monospace",room:"Operations control",mission:"Keep multidisciplinary work understandable through planning, documentation, versioning and honest status reporting.",focus:["Project planning","Technical documentation","Release history","Risk and decision logs"],studio:"Project operations centre"}
];
const records=[
{date:"31 DEC 2026",type:"milestone",title:"Portfolio repository foundation",description:"Created the initial GitHub Pages website structure, responsive styling, navigation and deployment workflow.",status:"active",dept:"operations"},
{date:"31 DEC 2026",type:"research",title:"Eight-department facility concept",description:"Defined eight engineering divisions and their separate colour, typography and environment directions.",status:"research",dept:"research"},
{date:"31 DEC 2026",type:"milestone",title:"Interactive 3D facility prototype",description:"Added a procedural Three.js facility model with department selection, orbit controls and a fallback view.",status:"prototype",dept:"robotics"},
{date:"31 DEC 2026",type:"news",title:"Portfolio foundation release",description:"The first public-facing foundation of the multidisciplinary engineering portfolio was committed to GitHub.",status:"active",dept:"operations"},
{date:"31 DEC 2026",type:"news",title:"Journal and credentials areas added",description:"Added dedicated areas for development notes, learning records, skills and verified certificates. No certificates are claimed yet.",status:"active",dept:"research"},
{date:"31 DEC 2026",type:"learning",title:"Documenting the development process",description:"The archive is being structured to record research, decisions, unsuccessful experiments, pauses and discontinued work alongside progress.",status:"research",dept:"operations"}
];
const $=s=>document.querySelector(s);
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function renderDepartments(){
 const list=$("#facility-departments"),grid=$("#department-grid");
 list.innerHTML=departments.map(d=>`<button class="facility-dept" data-dept="${d.id}" style="--dept:${d.color}"><span class="dept-number">${d.n}</span><span class="dept-name">${d.short}</span></button>`).join("");
 grid.innerHTML=departments.map(d=>`<article class="department-card" data-dept="${d.id}" style="--dept:${d.color};--dept-font:${d.font};background:linear-gradient(145deg,${d.bg},var(--bg2) 72%)"><div class="dept-top"><span>${d.n} / DIVISION</span><span>↗</span></div><h3>${d.name}</h3><p>${d.desc}</p><span class="dept-open">↗</span></article>`).join("");
 document.querySelectorAll("[data-dept]").forEach(el=>el.addEventListener("click",()=>selectDepartment(el.dataset.dept)));
}
function renderArchive(){
 const q=$("#archive-search").value.trim().toLowerCase(),type=$("#type-filter").value,status=$("#status-filter").value,dept=$("#department-filter").value;
 const filtered=records.filter(r=>(type==="all"||r.type===type)&&(status==="all"||r.status===status)&&(dept==="all"||r.dept===dept)&&[r.title,r.description,r.dept,r.status,r.type].join(" ").toLowerCase().includes(q));
 $("#result-count").textContent=String(filtered.length).padStart(2,"0")+" RECORD"+(filtered.length===1?"":"S");
 $("#archive-list").innerHTML=filtered.map(r=>`<article class="archive-item"><span class="archive-date">${r.date}</span><div><h3>${escapeHtml(r.title)}</h3><p>${escapeHtml(r.description)}</p></div><span class="archive-status">${r.status.toUpperCase()}</span><span class="archive-arrow">↗</span></article>`).join("");
 $("#empty-state").hidden=filtered.length!==0;
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
let activeDept=departments[0].id;
function selectDepartment(id){
 const d=departments.find(x=>x.id===id);if(!d)return;activeDept=id;
 document.documentElement.style.setProperty('--dept-accent',d.color);
 const detail=$("#department-detail");
 if(detail){detail.style.setProperty('--dept',d.color);detail.style.setProperty('--dept-bg',d.bg);detail.style.setProperty('--dept-font',d.font);detail.innerHTML='<div class="department-detail-head"><div><span class="detail-kicker">'+d.n+' / DIVISION PROFILE</span><h3>'+escapeHtml(d.name)+'</h3></div><span class="detail-room">'+escapeHtml(d.studio.toUpperCase())+'</span></div><p class="detail-mission">'+escapeHtml(d.mission)+'</p><div class="detail-focus"><span class="detail-kicker">CORE AREAS</span><ul>'+d.focus.map(x=>'<li>'+escapeHtml(x)+'</li>').join('')+'</ul></div><div class="detail-foot"><span>DESIGN SYSTEM / '+d.short+'</span><span>THEME '+d.color.toUpperCase()+'</span></div>';}
 document.querySelectorAll('.facility-dept').forEach(el=>el.classList.toggle('active',el.dataset.dept===id));
 const label=$("#scene-coordinates");if(label)label.textContent=d.n+' / '+d.room.toUpperCase();
 if(window.facilitySelect)window.facilitySelect(id);
}
function renderNewsFeed(){const feed=$("#news-feed");if(!feed)return;const news=records.filter(r=>r.type==="news").slice().reverse();feed.innerHTML=news.map(r=>"<article class=\"news-item\"><span>"+r.date+" / "+r.dept.toUpperCase()+"</span><h4>"+escapeHtml(r.title)+"</h4><p>"+escapeHtml(r.description)+"</p></article>").join("");}
renderDepartments();renderArchive();renderNewsFeed();selectDepartment(activeDept);
$("#archive-search").addEventListener("input",renderArchive);$("#type-filter").addEventListener("change",renderArchive);$("#status-filter").addEventListener("change",renderArchive);$("#department-filter").addEventListener("change",renderArchive);
try{if(localStorage.getItem("portfolio-theme")==="light")document.body.classList.add("light");}catch(e){}
$("#theme-toggle").textContent=document.body.classList.contains("light")?"☼":"◐";
$("#theme-toggle").addEventListener("click",()=>{document.body.classList.toggle("light");const light=document.body.classList.contains("light");$("#theme-toggle").textContent=light?"☼":"◐";try{localStorage.setItem("portfolio-theme",light?"light":"dark");}catch(e){}});
$("#menu-toggle").addEventListener("click",()=>{const nav=$("#mobile-nav"),open=$("#menu-toggle").getAttribute("aria-expanded")==="true";$("#menu-toggle").setAttribute("aria-expanded",String(!open));nav.hidden=open;});
$("#mobile-nav").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{$("#mobile-nav").hidden=true;$("#menu-toggle").setAttribute("aria-expanded","false");}));
$("#year").textContent=new Date().getFullYear();
let scrollTick=false;window.addEventListener("scroll",()=>{if(scrollTick)return;scrollTick=true;requestAnimationFrame(()=>{const max=document.documentElement.scrollHeight-window.innerHeight;const ratio=max>0?window.scrollY/max:0;$("#scroll-progress").style.transform="scaleX("+ratio+")";scrollTick=false;});},{passive:true});
document.addEventListener("keydown",e=>{if(e.key==="/"&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();$("#archive-search").focus();}if(e.key==="Escape"&&document.activeElement===$("#archive-search")){$("#archive-search").value="";renderArchive();$("#archive-search").blur();}});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target);}}),{threshold:.12});
document.querySelectorAll(".section-heading,.principle-grid article,.contact-panel").forEach(el=>{el.classList.add("reveal");observer.observe(el);});

async function initFacility(){
 const canvas=$("#facility-canvas"),fallback=$("#scene-fallback");
 try{
  const THREE=await import("https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js");
  const {OrbitControls}=await import("https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js");
  const renderer=new THREE.WebGLRenderer({canvas,antialias:window.devicePixelRatio<2,alpha:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.6));renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);renderer.outputColorSpace=THREE.SRGBColorSpace;
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x101c25,18,52);
  const camera=new THREE.PerspectiveCamera(42,canvas.clientWidth/canvas.clientHeight,.1,100);camera.position.set(12,11,17);
  const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.dampingFactor=.055;controls.minDistance=9;controls.maxDistance=32;controls.maxPolarAngle=Math.PI*.48;controls.target.set(0,1.2,0);
  scene.add(new THREE.HemisphereLight(0xbfd6e2,0x17212a,2.1));
  const key=new THREE.DirectionalLight(0xe2f0f5,2.6);key.position.set(8,15,10);scene.add(key);
  const rim=new THREE.PointLight(0x668fa5,24,35);rim.position.set(-9,7,-6);scene.add(rim);
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshStandardMaterial({color:0x101b23,roughness:.9,metalness:.15}));ground.rotation.x=-Math.PI/2;ground.position.y=-.12;scene.add(ground);
  const grid=new THREE.GridHelper(48,48,0x4d7182,0x29414e);grid.position.y=-.1;scene.add(grid);
  const mat=(color,metal=.5,rough=.45)=>new THREE.MeshStandardMaterial({color,metalness:metal,roughness:rough});
  const baseMat=mat(0x253946,.65,.48),trimMat=mat(0x718d9b,.7,.32),glassMat=new THREE.MeshPhysicalMaterial({color:0x52798b,metalness:.55,roughness:.2,transparent:true,opacity:.72});
  const facility=new THREE.Group();scene.add(facility);
  const floor=new THREE.Mesh(new THREE.BoxGeometry(17,.35,12),baseMat);floor.position.y=.15;facility.add(floor);
  const atrium=new THREE.Mesh(new THREE.BoxGeometry(5,4.5,5),glassMat);atrium.position.set(0,2.55,0);facility.add(atrium);
  const atriumFrame=new THREE.EdgesGeometry(new THREE.BoxGeometry(5.12,4.62,5.12));const frame=new THREE.LineSegments(atriumFrame,new THREE.LineBasicMaterial({color:0xa4c3cf,transparent:true,opacity:.8}));frame.position.copy(atrium.position);facility.add(frame);
  const centralCore=new THREE.Mesh(new THREE.CylinderGeometry(.72,.95,2.6,8,1,true),new THREE.MeshStandardMaterial({color:0x6e9aaa,emissive:0x183a49,metalness:.75,roughness:.25,side:THREE.DoubleSide}));centralCore.position.set(0,2.6,0);facility.add(centralCore);
  const deptMeshes=[];
  const positions=[[-5.3,1.2,-3.6],[-1.8,1.2,-4.4],[5.2,1.2,-3.5],[5.4,1.2,3.5],[1.8,1.2,4.3],[-5.2,1.2,3.5],[-8,1.2,0],[8,1.2,0]];
  departments.forEach((d,i)=>{
   const group=new THREE.Group();group.position.set(...positions[i]);group.userData.dept=d.id;
   const color=new THREE.Color(d.color);
   const building=new THREE.Mesh(new THREE.BoxGeometry(3.3,2.35,2.7),mat(0x263a46,.65,.38));building.position.y=1.3;group.add(building);
   const roof=new THREE.Mesh(new THREE.BoxGeometry(3.42,.12,2.82),new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.16,metalness:.65,roughness:.3}));roof.position.y=2.52;group.add(roof);
   const windowMat=new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.3,metalness:.3,roughness:.2});
   for(let w=0;w<3;w++){const win=new THREE.Mesh(new THREE.BoxGeometry(.72,.62,.045),windowMat);win.position.set(-.9+w*.9,1.35,1.37);group.add(win);}
   const side=new THREE.Mesh(new THREE.BoxGeometry(.05,1.35,1.7),trimMat);side.position.set(1.68,1.2,0);group.add(side);
   const beacon=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,.48,8),new THREE.MeshBasicMaterial({color}));beacon.position.set(0,2.85,0);group.add(beacon);
   const glow=new THREE.PointLight(color,1.8,5);glow.position.set(0,3.1,0);group.add(glow);
   facility.add(group);deptMeshes.push({id:d.id,group,building,roof,beacon,color});
  });
  for(let x=-1;x<=1;x+=2){const beam=new THREE.Mesh(new THREE.BoxGeometry(.18,3.5,.18),trimMat);beam.position.set(x*2.45,2.1,0);facility.add(beam);}
  const ring=new THREE.Mesh(new THREE.TorusGeometry(2.9,.035,8,100),new THREE.MeshBasicMaterial({color:0x779eae,transparent:true,opacity:.65}));ring.rotation.x=Math.PI/2;ring.position.y=4.7;facility.add(ring);
  const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();let hovered=null;
  function hitTest(e){const rect=canvas.getBoundingClientRect();pointer.x=((e.clientX-rect.left)/rect.width)*2-1;pointer.y=-((e.clientY-rect.top)/rect.height)*2+1;raycaster.setFromCamera(pointer,camera);const hits=raycaster.intersectObjects(deptMeshes.map(x=>x.group),true);if(hits.length){let obj=hits[0].object;while(obj&&!obj.userData.dept)obj=obj.parent;return obj?.userData.dept||null;}return null;}
  canvas.addEventListener("pointermove",e=>{const id=hitTest(e);canvas.style.cursor=id?"pointer":"grab";hovered=id;});
  canvas.addEventListener("click",e=>{const id=hitTest(e);if(id)selectDepartment(id);});
  window.facilitySelect=id=>{deptMeshes.forEach(m=>{const selected=m.id===id;m.roof.material.emissiveIntensity=selected?.7:.16;m.building.scale.y=selected?1.06:1;m.group.position.y=selected?1.35:1.2;});};
  $("#reset-view").addEventListener("click",()=>{camera.position.set(12,11,17);controls.target.set(0,1.2,0);controls.update();});
  const resize=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);};new ResizeObserver(resize).observe(canvas);
  let raf=0;const clock=new THREE.Clock();
  function animate(){raf=requestAnimationFrame(animate);const t=clock.getElapsedTime();centralCore.rotation.y=t*.22;ring.rotation.z=t*.08;deptMeshes.forEach((m,i)=>{m.beacon.position.y=2.85+Math.sin(t*1.3+i)*.08;});if(!reduceMotion)controls.update();renderer.render(scene,camera);}
  animate();window.addEventListener("pagehide",()=>cancelAnimationFrame(raf),{once:true});
 }catch(error){console.warn("3D facility unavailable; showing accessible fallback.",error);canvas.hidden=true;fallback.hidden=false;}
}
initFacility();
