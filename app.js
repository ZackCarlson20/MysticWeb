const $=s=>document.querySelector(s), quote=$('#quote'), design=$('#design'), form=$('form'),menu=$('#menu'),nav=$('nav');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(e.target!==menu)toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const projects=[
['Pine & Peak','Cabin rentals','PINE & PEAK','A quieter<br>kind of stay.','Explore cabins','A cabin rental homepage that gives guests a feel for the location before they browse properties. Each cabin would have a photo gallery, nightly rate, and a direct booking link.'],
['Apex Auto','Auto detailing','APEX / AUTO','Precision<br>detailing.','View packages','A detailing site built around comparing services. Large vehicle photos set the tone, then a package selector helps drivers choose the right level of care before booking.'],
['Clara Lane','Wedding photography','Clara Lane','Hold on to<br>the feeling.','View galleries','A wedding portfolio that leads with one full-width photograph. Couples can browse complete weddings, review starting prices, and inquire about their date.'],
['Ember & Oak','Restaurant','EMBER & OAK','Gather around<br>the table.','Explore the menu','A neighborhood restaurant concept with a seasonal menu, opening hours, location and reservation calls to action.'],
['Harbor & Home','Home services','HARBOR & HOME','Built right.<br>Made to last.','Request an estimate','A contractor concept focused on service areas, project galleries and straightforward estimate requests.']];
function mock(i){let [,,logo,title,link]=projects[i];return '<span class="mock p'+i+'" style="--photo:'+(i<3?'url(project'+i+'.webp)':i===3?'linear-gradient(135deg,#25120c,#87442a 65%,#b78c55)':'linear-gradient(135deg,#102e38,#38675f 65%,#b5ad89)')+'" aria-hidden="true"><strong>'+logo+'</strong><b>'+title+'</b><small>'+link+'</small></span>'}
let start=0;
function render(){let items=[0,1,2].map(n=>{let i=(start+n)%projects.length,p=projects[i],btn=document.createElement('button');btn.className='project';btn.innerHTML=mock(i)+'<strong>'+p[0]+'</strong><small>'+p[1]+' · Concept</small>';btn.onclick=()=>{$('#example').innerHTML=mock(i)+'<h2 id="projecttitle">'+p[0]+' concept</h2><p>'+p[5]+'</p>';design.showModal()};return btn});$('#projects').replaceChildren(...items)}
render();$('#prev').onclick=()=>{start=(start+projects.length-1)%projects.length;render()};$('#next').onclick=()=>{start=(start+1)%projects.length;render()};
[['One page',249,'A single scrolling page with your services, photos, and a clear way to call or request a quote.'],['Three pages',449,'A homepage, a dedicated services page, and a contact page with a map or booking link.'],['Five pages',699,'Room for a gallery, your story, and detailed service pages, plus a homepage and inquiry form.']].forEach(([name,price,desc],i)=>$('.plans').insertAdjacentHTML('beforeend','<article><h3>'+name+'</h3><div class="price">From <b>$'+price+'</b></div><p>'+desc+'</p><button class="'+(i===1?'':'outline')+'" data-start="'+name+'">Get a quote</button></article>'));
document.querySelectorAll('[data-start]').forEach(b=>b.onclick=()=>{if(!sending){form.hidden=false;if(design.open){form.notes.value='I like the '+$('#projecttitle').textContent+'. '+form.notes.value;design.close()}form.plan.selectedIndex=0;if(b.dataset.start)form.plan.value=b.dataset.start;$('[role=status]').textContent='';}quote.showModal()});
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
const statusBox=quote.querySelector('[role=status]'), send=$('#send');
let sending=false;
form.notes.oninput=()=>form.notes.setCustomValidity('');
form.onsubmit=async event=>{
  event.preventDefault();
  if(sending || form.botcheck.checked) return;
  if(!form.notes.value.trim()){
    form.notes.setCustomValidity('Please describe your project.');
    form.notes.reportValidity();
    return;
  }
  const payload={
    access_key:form.access_key.value,
    from_name:form.from_name.value,
    subject:'Mystic Web Studio | Quote request — '+form.plan.value,
    name:form.person.value.trim(),
    email:form.email.value.trim(),
    project_type:form.plan.value,
    message:form.notes.value.trim()
  };
  sending=true;
  const fields=Array.from(form.elements);
  fields.forEach(f=>f.disabled=true);
  send.textContent='Sending…';
  statusBox.textContent='';
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),20000);
  try {
    const response=await fetch(form.action,{
      method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
      body:JSON.stringify(payload),signal:controller.signal
    });
    const result=await response.json();
    if(!response.ok || result.success!==true) throw new Error('Unconfirmed');
    form.reset();
    form.hidden=true;
    statusBox.textContent='Thanks! Your quote request was submitted. Zack will follow up by email.';
  } catch {
    statusBox.textContent='We couldn’t confirm your request. Your details are still here. Try again or email carlsonzack24@gmail.com directly.';
  } finally {
    clearTimeout(timer);
    sending=false;
    fields.forEach(f=>f.disabled=false);
    send.textContent='Submit quote request';
    if(quote.open) statusBox.focus();
  }
};
