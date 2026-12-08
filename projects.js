async function loadProjects(){
 const grid=document.getElementById('projectGrid');
 try{
  const res=await fetch('projects.json'); const projects=await res.json();
  const loc=document.getElementById('locationFilter');
  [...new Set(projects.map(p=>p.location).filter(Boolean))].forEach(v=>{const o=document.createElement('option');o.value=v;o.textContent=v;loc.append(o)});
  function render(){
   const l=loc.value,c=document.getElementById('capacityFilter').value;
   const list=projects.filter(p=>{
    const locationMatch=l==='all'||p.location===l, k=p.capacityKw;
    const capacityMatch=c==='all'||(k!==null&&k!==undefined&&((c==='0-50'&&k<=50)||(c==='50-100'&&k>50&&k<=100)||(c==='100-500'&&k>100&&k<=500)||(c==='500+'&&k>500)));
    return locationMatch&&capacityMatch;
   });
   grid.innerHTML='';
   if(!list.length){grid.innerHTML='<p class="empty">No projects match this filter yet. Projects with unconfirmed capacity appear under “All capacities”.</p>';return}
   list.forEach(p=>{
    const card=document.createElement('article');card.className='project-card';
    const media=document.createElement(p.type==='video'?'video':'img');media.src=p.media;
    if(p.type==='video'){media.controls=true;media.playsInline=true;media.preload='metadata'}else media.alt=p.title;
    const body=document.createElement('div'),h=document.createElement('h3');h.textContent=p.title;
    const meta=document.createElement('p');meta.textContent=`${p.location} · ${p.capacityKw===null||p.capacityKw===undefined?'Capacity to be confirmed':p.capacityKw+' kW'} · ${p.duration||'Duration not specified'}`;
    const desc=document.createElement('p');desc.textContent=p.description||'';const status=document.createElement('p');status.className='project-status';status.textContent=p.status||'';body.append(h,meta,status,desc);card.append(media,body);grid.append(card);
   });
  }
  loc.addEventListener('change',render);document.getElementById('capacityFilter').addEventListener('change',render);render();
 }catch(e){grid.innerHTML='<p class="empty">Gallery setup needs a local web server or GitHub Pages to load the project manifest.</p>'}
}
document.addEventListener('DOMContentLoaded',loadProjects);
