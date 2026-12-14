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
 ${level?`<div class="level">Nehézség: <span style="--pct:${level*20}%" aria-hidden="true"></span> ${level}/5</div>`:''}
 <h2>${mark}</h2><div class="row"><p>${desc}</p><button class="book" data-id="${i}" aria-label="Foglalás – ${name}">Foglalás</button></div></article>`
}
$('#gallery').innerHTML=[0,2,1,5,3,4,6,8].map(poster).join('')
$('#more').innerHTML=poster(7)+poster(9)
const modal=$('dialog')
modal.querySelector('h2').insertAdjacentHTML('afterend','<strong></strong>')
function menu(open){
 $('header').classList.toggle('open',open)
 $('#menu').setAttribute('aria-expanded',open)
}
document.addEventListener('click',e=>{
 const button=e.target.closest('button')
 menu(button===$('#menu')&&!$('header').classList.contains('open'))
 if(button?.dataset.id){
  modal.querySelector('strong').textContent=rooms[button.dataset.id][0]
  modal.showModal()
 }
 if(button===$('.close')||e.target===modal)modal.close()
})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
