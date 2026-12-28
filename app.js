const $=s=>document.querySelector(s), quote=$('#quote'), design=$('#design'), form=$('form'),menu=$('#menu'),nav=$('nav');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(e.target!==menu)toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const projects=[
['Pine & Peak','Cabin rentals','PINE & PEAK','A quieter<br>kind of stay.','Explore cabins','A cabin rental homepage that gives guests a feel for the location before they browse properties. Each cabin would have a photo gallery, nightly rate, and a direct booking link.'],
['Apex Auto','Auto detailing','APEX / AUTO','Precision<br>detailing.','View packages','A detailing site built around comparing services. Large vehicle photos set the tone, then a package selector helps drivers choose the right level of care before booking.'],
['Clara Lane','Wedding photography','Clara Lane','Hold on to<br>the feeling.','View galleries','A wedding portfolio that leads with one full-width photograph. Couples can browse complete weddings, review starting prices, and inquire about their date.']];
function mock(i){let [,,logo,title,link]=projects[i];return '<span class="mock p'+i+'" style="--photo:url(project'+i+'.webp)" aria-hidden="true"><strong>'+logo+'</strong><b>'+title+'</b><small>'+link+'</small></span>'}
let start=0;
function render(){let items=[0,1,2].map(n=>{let i=(start+n)%3,p=projects[i],btn=document.createElement('button');btn.className='project';btn.innerHTML=mock(i)+'<strong>'+p[0]+'</strong><small>'+p[1]+' · Concept</small>';btn.onclick=()=>{$('#example').innerHTML=mock(i)+'<h2 id="projecttitle">'+p[0]+' concept</h2><p>'+p[5]+'</p>';design.showModal()};return btn});$('#projects').replaceChildren(...items)}
render();$('#prev').onclick=()=>{start=(start+2)%3;render()};$('#next').onclick=()=>{start=(start+1)%3;render()};
[['One page',249,'A single scrolling page with your services, photos, and a clear way to call or request a quote.'],['Three pages',449,'A homepage, a dedicated services page, and a contact page with a map or booking link.'],['Five pages',699,'Room for a gallery, your story, and detailed service pages, plus a homepage and inquiry form.']].forEach(([name,price,desc],i)=>$('.plans').insertAdjacentHTML('beforeend','<article><h3>'+name+'</h3><div class="price">From <b>$'+price+'</b></div><p>'+desc+'</p><button class="'+(i===1?'':'outline')+'" data-start="'+name+'">Get a quote</button></article>'));
document.querySelectorAll('[data-start]').forEach(b=>b.onclick=()=>{if(design.open){form.notes.value='I like the '+$('#projecttitle').textContent+'. '+form.notes.value;design.close()}form.plan.selectedIndex=0;if(b.dataset.start)form.plan.value=b.dataset.start;$('[role=status]').textContent='';quote.showModal()});
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
function brief(){return 'Hi Zack,\n\nI’d like a quote for my website.\nProject: '+form.plan.value+'\n'+form.notes.value+'\n\n'+form.person.value+'\n'+form.email.value}
form.onsubmit=e=>{e.preventDefault();if(!form.notes.value.trim()){form.notes.focus();return}location.href='mailto:carlsonzack24@gmail.com?subject='+encodeURIComponent('Website inquiry — '+form.plan.value)+'&body='+encodeURIComponent(brief())};
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(brief());$('[role=status]').textContent='Details copied.'}catch{prompt('Copy your project details',brief())}};
