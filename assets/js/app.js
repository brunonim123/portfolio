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
let records=[];
let projectRecords=[];
const $=s=>document.querySelector(s);
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function renderDepartments(){
 const list=$("#facility-departments"),grid=$("#department-grid");
 list.innerHTML=departments.map(d=>`<button class="facility-dept" data-dept="${d.id}" style="--dept:${d.color}"><span class="dept-number">${d.n}</span><span class="dept-name">${d.short}</span></button>`).join("");
 grid.innerHTML=departments.map(d=>`<button type="button" class="department-card" data-dept="${d.id}" aria-label="Explore ${d.name}" style="--dept:${d.color};--dept-font:${d.font};background:linear-gradient(145deg,${d.bg},var(--bg2) 72%)"><span class="dept-top"><span>${d.n} / DIVISION</span><span aria-hidden="true">↗</span></span><h3>${d.name}</h3><p>${d.desc}</p><span class="dept-open" aria-hidden="true">↗</span></button>`).join("");
 document.querySelectorAll("[data-dept]").forEach(el=>el.addEventListener("click",()=>selectDepartment(el.dataset.dept)));
}
function renderArchive(){
 const q=$("#archive-search").value.trim().toLowerCase(),type=$("#type-filter").value,status=$("#status-filter").value,dept=$("#department-filter").value;
 const filtered=records.filter(r=>(type==="all"||r.type===type)&&(status==="all"||r.status===status)&&(dept==="all"||r.dept===dept)&&[r.title,r.description,r.dept,r.status,r.type,r.evidence].join(" ").toLowerCase().includes(q));
 $("#result-count").textContent=String(filtered.length).padStart(2,"0")+" RECORD"+(filtered.length===1?"":"S");
 $("#archive-list").innerHTML=filtered.map(r=>{
  const department=departments.find(d=>d.id===r.dept);
  const departmentName=department?department.name:r.dept||"Unassigned";
  return `<article class="archive-item"><span class="archive-date">${escapeHtml(r.date)}</span><div class="archive-copy"><h3>${escapeHtml(r.title)}</h3><p>${escapeHtml(r.description)}</p><details class="archive-more"><summary>RECORD DETAILS <span>＋</span></summary><div class="archive-more-content"><span>TYPE / ${escapeHtml(String(r.type||"record").replace(/-/g," ").toUpperCase())}</span><span>DEPARTMENT / ${escapeHtml(departmentName.toUpperCase())}</span><p>EVIDENCE / ${escapeHtml(r.evidence||"Not supplied")}</p></div></details></div><span class="archive-status">${escapeHtml(String(r.status||"unclassified").toUpperCase())}</span><span class="archive-arrow" aria-hidden="true">↗</span></article>`;
 }).join("");
 $("#empty-state").hidden=filtered.length!==0;
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
let activeDept=departments[0].id;
let tourIndex=0;
function selectDepartment(id){
 const d=departments.find(x=>x.id===id);if(!d)return;activeDept=id;
 document.documentElement.style.setProperty('--dept-accent',d.color);
 const detail=$("#department-detail");
 if(detail){detail.style.setProperty('--dept',d.color);detail.style.setProperty('--dept-bg',d.bg);detail.style.setProperty('--dept-font',d.font);detail.innerHTML='<div class="department-detail-head"><div><span class="detail-kicker">'+d.n+' / DIVISION PROFILE</span><h3>'+escapeHtml(d.name)+'</h3></div><span class="detail-room">'+escapeHtml(d.studio.toUpperCase())+'</span></div><p class="detail-mission">'+escapeHtml(d.mission)+'</p><div class="detail-focus"><div class="workspace-explorations"><span class="detail-kicker">WORKSPACE EXPLORATIONS</span><div class="workspace-grid">'+d.focus.map((x,i)=>'<details class="workspace-item"><summary><span class="workspace-index">'+String(i+1).padStart(2,'0')+'</span><span>'+escapeHtml(x)+'</span><b aria-hidden="true">＋</b></summary><div class="workspace-content"><p>'+escapeHtml(d.mission)+'</p><small>Project demonstrations and supporting records will appear here when documented.</small></div></details>').join('')+'</div></div><div class="detail-foot"><span>DESIGN SYSTEM / '+d.short+'</span><span>THEME '+d.color.toUpperCase()+'</span></div>';}
 document.querySelectorAll('.facility-dept').forEach(el=>el.classList.toggle('active',el.dataset.dept===id));document.querySelectorAll(".department-card").forEach(el=>el.classList.toggle("active",el.dataset.dept===id));
 const info=$("#facility-info");if(info){info.style.setProperty("--dept",d.color);info.style.setProperty("--dept-bg",d.bg);info.style.setProperty("--dept-font",d.font);info.innerHTML='<span class="facility-info-kicker">'+d.n+' / SELECTED DIVISION</span><h3>'+escapeHtml(d.name)+'</h3><p>'+escapeHtml(d.mission)+'</p><div class="facility-info-focus">'+d.focus.map(x=>'<span>'+escapeHtml(x)+'</span>').join('')+'</div><a href="#departments">OPEN FULL DEPARTMENT PROFILE ↗</a>';}
 const label=$("#scene-coordinates");if(label)label.textContent=d.n+' / '+d.room.toUpperCase();
 tourIndex=departments.findIndex(x=>x.id===id);const indicator=$("#tour-indicator");if(indicator)indicator.textContent=d.n+" / 08 · "+d.short;
 if(window.facilitySelect)window.facilitySelect(id);
}
function renderProjects(){
 const filter=$("#project-filter").value;
 const filtered=projectRecords.filter(p=>filter==="all"||p.department===filter);
 $("#project-count").textContent=String(filtered.length).padStart(2,"0")+" PROJECT"+(filtered.length===1?"":"S");
 $("#project-grid").innerHTML=filtered.map((p,i)=>`<article class="project-card" style="--project-accent:${escapeHtml(p.accent||"#8fa3ad")}">
  <div class="project-card-top"><span>${String(i+1).padStart(2,"0")} / ${escapeHtml(p.department.toUpperCase())}</span><span class="project-stage">${escapeHtml(p.stage.toUpperCase())}</span></div>
  <h3>${escapeHtml(p.title)}</h3><p class="project-description">${escapeHtml(p.description)}</p>
  <ul class="project-tags">${(p.capabilities||[]).map(tag=>`<li>${escapeHtml(tag)}</li>`).join("")}</ul>
  <details class="project-scope"><summary>TECHNICAL SCOPE & LIMITATIONS <span>＋</span></summary><p>${escapeHtml(p.scope)}</p></details>
  <a class="project-source" href="${escapeHtml(p.repository)}" target="_blank" rel="noopener noreferrer">VIEW SOURCE REPOSITORY <span>↗</span></a>
 </article>`).join("");
}
function renderNewsFeed(){const feed=$("#news-feed");if(!feed)return;const news=records.filter(r=>r.type==="news").slice().reverse();feed.innerHTML=news.map(r=>"<article class=\"news-item\"><span>"+r.date+" / "+r.dept.toUpperCase()+"</span><h4>"+escapeHtml(r.title)+"</h4><p>"+escapeHtml(r.description)+"</p></article>").join("");}
renderDepartments();selectDepartment(activeDept);
function stepTour(direction){tourIndex=(tourIndex+direction+departments.length)%departments.length;selectDepartment(departments[tourIndex].id);}
$("#tour-previous").addEventListener("click",()=>stepTour(-1));
$("#tour-next").addEventListener("click",()=>stepTour(1));
async function loadArchiveData(){
 try{
  const response=await fetch(new URL("../../data/portfolio.json",import.meta.url));
  if(!response.ok)throw new Error("Archive data request failed: "+response.status);
  const data=await response.json();
  records=(data.records||[]).map(r=>({...r,dept:r.department||r.dept,date:/^\d{4}-\d{2}-\d{2}$/.test(r.date)?new Date(r.date+"T12:00:00Z").toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"}).toUpperCase():r.date}));
  projectRecords=data.projects||[];renderArchive();renderNewsFeed();renderProjects();
 }catch(error){console.error("Could not load portfolio archive data.",error);$("#archive-list").innerHTML="<p class='archive-disclaimer'>The archive data could not be loaded. Please try again later.</p>";}
}
loadArchiveData();
$("#project-filter").addEventListener("change",renderProjects);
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
  const camera=new THREE.PerspectiveCamera(42,canvas.clientWidth/canvas.clientHeight,.1,100);camera.position.set(24,20,28);camera.far=180;camera.updateProjectionMatrix();
  const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.dampingFactor=.055;controls.minDistance=12;controls.maxDistance=65;controls.maxPolarAngle=Math.PI*.48;controls.target.set(0,1.3,0);
  const cameraGoal=camera.position.clone(),targetGoal=controls.target.clone();
  scene.add(new THREE.HemisphereLight(0xbfd6e2,0x17212a,2.1));
  const key=new THREE.DirectionalLight(0xe2f0f5,2.6);key.position.set(8,15,10);scene.add(key);
  const rim=new THREE.PointLight(0x668fa5,24,35);rim.position.set(-9,7,-6);scene.add(rim);
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshStandardMaterial({color:0x101b23,roughness:.9,metalness:.15}));ground.rotation.x=-Math.PI/2;ground.position.y=-.12;scene.add(ground);
  const grid=new THREE.GridHelper(48,48,0x4d7182,0x29414e);grid.position.y=-.1;scene.add(grid);
  const mat=(color,metal=.5,rough=.45)=>new THREE.MeshStandardMaterial({color,metalness:metal,roughness:rough});
  const baseMat=mat(0x253946,.65,.48),trimMat=mat(0x718d9b,.7,.32),glassMat=new THREE.MeshPhysicalMaterial({color:0x52798b,metalness:.55,roughness:.2,transparent:true,opacity:.72});
  const facility=new THREE.Group();scene.add(facility);
  const campusOutline=new THREE.Shape();campusOutline.moveTo(-9,-4.8);campusOutline.lineTo(-5,-7);campusOutline.lineTo(5,-7);campusOutline.lineTo(9,-4.8);campusOutline.lineTo(10.5,-1.8);campusOutline.lineTo(10.5,1.8);campusOutline.lineTo(9,4.8);campusOutline.lineTo(5,7);campusOutline.lineTo(-5,7);campusOutline.lineTo(-9,4.8);campusOutline.lineTo(-10.5,1.8);campusOutline.lineTo(-10.5,-1.8);campusOutline.closePath();const floor=new THREE.Mesh(new THREE.ShapeGeometry(campusOutline),baseMat);floor.rotation.x=-Math.PI/2;floor.position.y=-.025;facility.add(floor);const campusEdge=new THREE.LineSegments(new THREE.EdgesGeometry(floor.geometry),new THREE.LineBasicMaterial({color:0x718d9b,transparent:true,opacity:.42}));campusEdge.rotation.copy(floor.rotation);campusEdge.position.copy(floor.position);facility.add(campusEdge);
  const courtyard=new THREE.Mesh(new THREE.CylinderGeometry(2.45,2.45,.12,48),mat(0x344c59,.55,.52));courtyard.position.set(0,.045,0);facility.add(courtyard);
  const courtyardEdge=new THREE.Mesh(new THREE.TorusGeometry(2.28,.035,8,64),new THREE.MeshBasicMaterial({color:0x8ba9b7,transparent:true,opacity:.65}));courtyardEdge.rotation.x=Math.PI/2;courtyardEdge.position.y=.12;facility.add(courtyardEdge);
  const courtyardHub=new THREE.Mesh(new THREE.CylinderGeometry(.82,.96,.16,12),mat(0x496777,.72,.32));courtyardHub.position.y=.17;facility.add(courtyardHub);
  const centralCore=new THREE.Mesh(new THREE.CylinderGeometry(.72,.95,2.6,8,1,true),new THREE.MeshStandardMaterial({color:0x6e9aaa,emissive:0x183a49,metalness:.75,roughness:.25,side:THREE.DoubleSide}));centralCore.position.set(0,2.6,0);facility.add(centralCore);
  const deptMeshes=[];
  const positions=[[-5.3,0,-3.6],[-1.8,0,-4.4],[5.2,0,-3.5],[5.4,0,3.5],[1.8,0,4.3],[-5.2,0,3.5],[-8,0,0],[8,0,0]];
  departments.forEach((d,i)=>{
   const group=new THREE.Group();group.position.set(...positions[i]);group.userData.dept=d.id;
   const color=new THREE.Color(d.color);
   const building=new THREE.Mesh(new THREE.BoxGeometry(3.3,2.35,2.7),mat(0x263a46,.65,.38));
   const architecture={ai:new THREE.CylinderGeometry(1.55,1.72,2.35,8),aerospace:new THREE.BoxGeometry(3.45,1.55,2.85),software:new THREE.BoxGeometry(2.65,2.9,2.35),electronics:new THREE.BoxGeometry(3.5,1.7,2.9),mechanical:new THREE.CylinderGeometry(1.55,1.72,2.35,12),research:new THREE.BoxGeometry(3.35,2.7,2.75),operations:new THREE.BoxGeometry(2.6,3.05,2.35)};
   if(architecture[d.id]){building.geometry.dispose();building.geometry=architecture[d.id];}
   building.position.y=1.3;group.add(building);
   if(d.id==="aerospace"){const arch=new THREE.Mesh(new THREE.TorusGeometry(1.25,.065,8,32,Math.PI),trimMat);arch.position.set(0,2.05,-.15);arch.rotation.y=Math.PI/2;group.add(arch);}
   if(d.id==="research"){for(let col=0;col<3;col++){const pillar=new THREE.Mesh(new THREE.CylinderGeometry(.09,.12,2.4,10),trimMat);pillar.position.set(-1.15+col*1.15,1.35,1.42);group.add(pillar);}}
   if(d.id==="operations"){const mast=new THREE.Mesh(new THREE.CylinderGeometry(.06,.1,.7,8),trimMat);mast.position.set(0,3.15,0);group.add(mast);}
   const roof=new THREE.Mesh(new THREE.BoxGeometry(3.42,.12,2.82),new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.16,metalness:.65,roughness:.3}));roof.position.y=2.52;group.add(roof);
   const windowMat=new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.3,metalness:.3,roughness:.2});
   for(let w=0;w<3;w++){const win=new THREE.Mesh(new THREE.BoxGeometry(.72,.62,.045),windowMat);win.position.set(-.9+w*.9,1.35,1.37);group.add(win);}
   const side=new THREE.Mesh(new THREE.BoxGeometry(.05,1.35,1.7),trimMat);side.position.set(1.68,1.2,0);group.add(side);
   const beacon=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,.48,8),new THREE.MeshBasicMaterial({color}));beacon.position.set(0,2.85,0);group.add(beacon);
   const glow=new THREE.PointLight(color,1.8,5);glow.position.set(0,3.1,0);group.add(glow);
   const eq=new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.12,metalness:.6,roughness:.35});
   const dark=mat(0x101b23,.7,.4);
   const box=(w,h,z,x,y,zz,m=eq)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,z),m);o.position.set(x,y,zz);group.add(o);return o;};
   if(d.id==="robotics"){box(1.4,.16,1.1,0,.25,-.3,dark);const arm=new THREE.Mesh(new THREE.CylinderGeometry(.12,.18,.9,12),eq);arm.position.set(-.4,1.15,-.3);group.add(arm);const joint=new THREE.Mesh(new THREE.SphereGeometry(.2,16,12),eq);joint.position.set(-.4,1.65,-.3);group.add(joint);box(.45,.12,.18,-.05,2.1,-.3);}
   else if(d.id==="ai"){for(let k=0;k<4;k++){const node=new THREE.Mesh(new THREE.IcosahedronGeometry(.22,1),eq);node.position.set(-.9+k*.6,1.2+(k%2)*.55,-.2);group.add(node);}const ring=new THREE.Mesh(new THREE.TorusGeometry(.95,.025,8,48),eq);ring.position.set(0,1.4,-.2);group.add(ring);}
   else if(d.id==="aerospace"){for(let k=0;k<3;k++){const ring=new THREE.Mesh(new THREE.TorusGeometry(.55+k*.13,.035,8,48),eq);ring.position.set(-.65+k*.65,1.35,-.3);ring.rotation.y=Math.PI/2;group.add(ring);}const wing=box(1.8,.08,.5,0,.95,.35,trimMat);wing.rotation.z=-.08;}
   else if(d.id==="software"){for(let a=0;a<3;a++){box(.48,1.55,.42,-.7+a*.7,.98,-.42,dark);for(let b=0;b<4;b++)box(.34,.055,.035,-.7+a*.7,.42+b*.34,-.195);}}
   else if(d.id==="electronics"){box(1.65,.08,1.15,0,.45,-.25,dark);for(let k=0;k<5;k++){box(.18,.18,.18,-.58+k*.29,.59,-.25);box(.06,.02,.72,-.58+k*.29,.56,-.25,trimMat);}}
   else if(d.id==="mechanical"){const gear=new THREE.Mesh(new THREE.CylinderGeometry(.64,.64,.22,12),eq);gear.position.set(-.25,.72,-.25);group.add(gear);for(let k=0;k<8;k++){const tooth=box(.18,.16,.22,-.25+Math.cos(k*Math.PI/4)*.68,.72,-.25+Math.sin(k*Math.PI/4)*.68);tooth.rotation.y=-k*Math.PI/4;}}
   else if(d.id==="research"){for(let a=0;a<3;a++){box(1.45,.12,.3,-.35,.55+a*.42,-.5,dark);for(let b=0;b<6;b++)box(.12,.28,.22,-.92+b*.23,.74+a*.42,-.5);}}
   else{box(2.1,1.15,.12,0,1.35,-.95,dark);for(let k=0;k<3;k++)box(.52,.62,.04,-.68+k*.68,1.4,-.87);box(1.8,.12,.65,0,.55,.2,dark);}
   facility.add(group);deptMeshes.push({id:d.id,group,building,roof,beacon,color});
  });
  for(let x=-1;x<=1;x+=2){const beam=new THREE.Mesh(new THREE.BoxGeometry(.18,3.5,.18),trimMat);beam.position.set(x*2.45,2.1,0);facility.add(beam);}
  const ring=new THREE.Mesh(new THREE.TorusGeometry(2.9,.035,8,100),new THREE.MeshBasicMaterial({color:0x779eae,transparent:true,opacity:.65}));ring.rotation.x=Math.PI/2;ring.position.y=4.7;facility.add(ring);
  const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();let hovered=null;
  function hitTest(e){const rect=canvas.getBoundingClientRect();pointer.x=((e.clientX-rect.left)/rect.width)*2-1;pointer.y=-((e.clientY-rect.top)/rect.height)*2+1;raycaster.setFromCamera(pointer,camera);const hits=raycaster.intersectObjects(deptMeshes.map(x=>x.group),true);if(hits.length){let obj=hits[0].object;while(obj&&!obj.userData.dept)obj=obj.parent;return obj?.userData.dept||null;}return null;}
  canvas.addEventListener("pointermove",e=>{const id=hitTest(e);canvas.style.cursor=id?"pointer":"grab";hovered=id;});
  canvas.addEventListener("click",e=>{const id=hitTest(e);if(id)selectDepartment(id);});
  window.facilitySelect=(id,focus=true)=>{const chosen=deptMeshes.find(m=>m.id===id);deptMeshes.forEach(m=>{const selected=m.id===id;m.roof.material.emissiveIntensity=selected?.7:.16;m.building.scale.y=selected?1.06:1;});if(chosen&&focus){cameraGoal.set(chosen.group.position.x+6.5,5.8,chosen.group.position.z+8.5);targetGoal.set(chosen.group.position.x,1.3,chosen.group.position.z);}};
  window.facilitySelect(activeDept,false);
  $("#reset-view").addEventListener("click",()=>{cameraGoal.set(24,20,28);targetGoal.set(0,1.3,0);});
  const resize=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);};new ResizeObserver(resize).observe(canvas.parentElement);resize();
  let raf=0;const clock=new THREE.Clock();
  function animate(){raf=requestAnimationFrame(animate);const t=clock.getElapsedTime();centralCore.rotation.y=t*.22;ring.rotation.z=t*.08;deptMeshes.forEach((m,i)=>{m.beacon.position.y=2.85+Math.sin(t*1.3+i)*.08;});if(!reduceMotion){camera.position.lerp(cameraGoal,.045);controls.target.lerp(targetGoal,.045);controls.update();}else{camera.position.copy(cameraGoal);controls.target.copy(targetGoal);controls.update();}renderer.render(scene,camera);}
  animate();window.addEventListener("pagehide",()=>cancelAnimationFrame(raf),{once:true});
 }catch(error){console.warn("3D facility unavailable; showing accessible fallback.",error);canvas.hidden=true;fallback.hidden=false;}
}
initFacility();
