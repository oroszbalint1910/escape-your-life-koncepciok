const $=s=>document.querySelector(s)
$('#intro').textContent=slogan
$('#end').innerHTML=footer
$('.faq').id='faq'
const icons=[
'M3 10h18v11H3zM2 6h20v4H2zM12 6v15M12 6C11 1 4 0 6 4Q7 6 12 6C13 1 20 0 18 4Q17 6 12 6Z',
'M9 12a4 4 0 1 0 0-8 4 4 0 1 0 0 8ZM2 21v-2a7 5 0 0 1 14 0v2M16 4a4 4 0 0 1 0 8M18 15q4 1 4 6',
'M1 9l11-6 11 6-11 5ZM5 11v6q7 6 14 0v-6M22 10v8',
'M12 21 3 12C-2 5 7 0 12 7c5-7 14-2 9 5Z',
'M3 21v-9q0-2 2-2h14q2 0 2 2v9ZM1 21h22M3 15q3 4 6 0 3 4 6 0 3 4 6 0M7 10V7m5 3V7m5 3V7M7 4V3m5 1V2m5 2V3']
const uses=$('.uses')
uses.insertAdjacentHTML('afterbegin','<a href="#gift">Ajándékutalvány</a>')
Array.from(uses.children).forEach((a,i)=>{
 const label=a.textContent
 a.innerHTML='<svg viewBox="0 0 24 24"><path d="'+icons[i]+'"/></svg>'+label[0]+label.slice(1).toLocaleLowerCase('hu')
})
$('#events').append(uses)
function poster(i){
 const [name,desc,level]=rooms[i]
 const mark=i<6?'<img class="mark" src="../assets/'+(13+i)+'.webp" alt="'+name+'">':name
 return `<article id="room${i}"><div class="art"><img class="bg" alt="" src="../assets/${i}.${i===5?'webp':'jpg'}"></div>
 ${level?`<div class="level"><span style="--pct:${level*20}%" aria-hidden="true"></span> Nehézség: <b>${level}/5</b></div>`:''}
 <h2>${mark}</h2><div class="row"><p>${desc}</p><div class="room-actions">
 <a class="detail" href="${roomRoutes[i][0]}" aria-label="Megnézem – ${name}">Megnézem</a>
 <a class="book" href="${i===7?'https://www.onlinefoglalas.hu/dszk':roomRoutes[i][1]}" aria-label="Foglalás – ${name}">FOGLALÁS<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></a>
 </div></div></article>`
}
$('#gallery').innerHTML=[0,2,1,5,3,4,6].map(poster).join('')
$('#more').innerHTML=poster(8)+poster(7)+poster(9)
function setMenu(open){
 $('header').classList.toggle('open',open)
 $('#menu').setAttribute('aria-expanded',open)
}
$('#menu').addEventListener('click',()=>setMenu(! $('header').classList.contains('open')))
document.addEventListener('click',event=>{
 if(!event.target.closest('header')||event.target.closest('header a'))setMenu(false)
})
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&$('header').classList.contains('open')){
  setMenu(false)
  $('#menu').focus()
 }
})
const faqTitle=$('.faq h2')
const panel=document.createElement('div')
panel.className='faq-title'
faqTitle.before(panel)
panel.append(faqTitle)
panel.insertAdjacentHTML('beforeend','<img src="../assets/12.png" alt="">')
const foot=$('footer')
const contact=foot.children[1],hours=foot.children[2]
const channels=contact.innerHTML.split('<br>')
channels[2]='<a href="tel:+36301628120">'+channels[2]+'</a>'
channels[3]='<a href="mailto:'+channels[3]+'">'+channels[3]+'</a>'
contact.innerHTML=channels.join('<br>')
const back=foot.lastElementChild
const bar=document.createElement('div')
bar.className='footbar'
bar.append(back)
bar.insertAdjacentHTML('beforeend','<a aria-label="Vissza az oldal tetejére" href="#top"><svg viewBox="0 0 24 24"><path d="M12 20V4m-7 7 7-7 7 7"/></svg></a>')
foot.append(bar)
const head=$('header')
function compact(){head.classList.toggle('float',scrollY>94)}
compact()
addEventListener('scroll',compact,{passive:true})
const motion=matchMedia('(prefers-reduced-motion: no-preference)')
const reveal=new IntersectionObserver(entries=>{
 for(const item of entries)if(item.isIntersecting){
   item.target.classList.remove('waiting')
   reveal.unobserve(item.target)
 }
},{rootMargin:'0px 0px 3% 0px'})
for(const el of document.querySelectorAll('article,#gift,.faq')){
 if(el.getBoundingClientRect().top>innerHeight){
  el.classList.add('waiting')
  reveal.observe(el)
 }
}
const sections=Array.from(document.querySelectorAll('#szobak,#room7,#gift,#faq,#kapcsolat'))
const links=Array.from(document.querySelectorAll('nav a[href^="#"]'))
let scheduled=false
function highlight(){
 scheduled=false
 const marker=innerHeight*.42
 const current=scrollY+innerHeight>=document.documentElement.scrollHeight-4?sections.at(-1):sections.filter(el=>el.getBoundingClientRect().top<=marker).at(-1)||sections[0]
 for(const a of links){
  const active=a.hash==='#'+current.id || (scrollY<20 && a.hash==='#top')
  a.classList.toggle('current',active)
  if(active)a.setAttribute('aria-current','location')
  else a.removeAttribute('aria-current')
 }
}
function schedule(){
 if(!scheduled){scheduled=true;requestAnimationFrame(highlight)}
}
addEventListener('scroll',schedule,{passive:true})
addEventListener('resize',schedule)
highlight()
for(const card of document.querySelectorAll('#gallery article')){
 const mark=card.querySelector('.mark')
 if(!mark)continue
 let frame=0
 card.addEventListener('pointermove',ev=>{
   if(ev.pointerType!=='mouse'||!motion.matches)return
   cancelAnimationFrame(frame)
   frame=requestAnimationFrame(()=>{
    const box=card.getBoundingClientRect()
    const x=(ev.clientX-box.left)/box.width-.5,y=(ev.clientY-box.top)/box.height-.5
    mark.style.transform='perspective(750px) translate('+x*14+'px,'+y*10+'px) rotateY('+x*8+'deg) rotateX('+(-y*8)+'deg) scale(1.055)'
   })
 })
 card.addEventListener('pointerleave',()=>{cancelAnimationFrame(frame);mark.style.transform=''})
}

