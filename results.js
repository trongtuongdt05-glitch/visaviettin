;(()=>{
const t=(vi,uk)=>document.documentElement.lang==='en-GB'?uk:vi
const data=[
[4,1,t('Visa Schengen · Áo','Schengen visa · Austria'),'Schengen'],
[1,1,t('Visa Schengen · Hungary','Schengen visa · Hungary'),'Schengen'],
[3,2,t('Thẻ tạm trú','Temporary residence card'),t('Việt Nam','Vietnam')],
[2,2,t('Giấy miễn thị thực','Visa exemption certificate'),t('Việt Nam','Vietnam')],
[0,3,t('Hộ chiếu Việt Nam','Vietnamese passport'),t('Tháng 10/2026','October 2026')],
[5,3,t('Hộ chiếu Việt Nam','Vietnamese passport'),t('Tháng 08/2026','August 2026')]]
const groups=[t('Tất cả','All'),'Visa Schengen',t('Cư trú & miễn thị thực','Residence & exemption'),t('Hộ chiếu','Passports')]
const root=document.createElement('section')
root.id='results'
document.getElementById('other').after(root)
root.innerHTML=`<div class="rs-top"><div><small>Visa Viettin</small><h2>${t('Kết quả hồ sơ thực tế','Client documents')}</h2><p>${t('Chọn loại hồ sơ và nhấn vào ảnh để xem chi tiết.','Filter by document type and select a photo to view it in detail.')}</p></div>
<div class="rs-tools"><button aria-label="${t('Ảnh trước','Previous')}">‹</button><button class="rs-pause"></button><button aria-label="${t('Ảnh tiếp','Next')}">›</button></div></div>
<div class="rs-filters"></div><div class="rs-track"></div>`
const viewer=document.createElement('dialog')
viewer.id='rs-view'
viewer.innerHTML=`<div class="rs-head"><strong></strong><button aria-label="${t('Đóng','Close')}">×</button></div><div class="rs-stage"><img alt=""></div><div class="rs-bottom"><button aria-label="${t('Trước','Previous')}">‹</button><span></span><button class="rs-zoom">＋</button><button aria-label="${t('Tiếp','Next')}">›</button></div>`
document.body.append(viewer)
const track=root.querySelector('.rs-track'),filters=root.querySelector('.rs-filters')
const [prev,pause,next]=root.querySelectorAll('.rs-tools button')
const [close,back,zoom,forward]=viewer.querySelectorAll('button')
const photo=viewer.querySelector('img'),stage=viewer.querySelector('.rs-stage')
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
let shown=data,at=0,paused=reduce,hover=false,timer,visible=true,touch=false
function show(i){
 at=(i+shown.length)%shown.length
 const [n,,title,detail]=shown[at]
 photo.src='result'+n+'.webp';photo.alt=title
 viewer.querySelector('strong').textContent=title
 viewer.querySelector('span').textContent=(at+1)+' / '+shown.length
 viewer.setAttribute('aria-label',title+' · '+detail)
 scale(false)
 if(!viewer.open)viewer.showModal()
}
function scale(on){
 stage.classList.toggle('expanded',on);zoom.textContent=on?'−':'＋'
 zoom.setAttribute('aria-label',on?t('Thu nhỏ','Zoom out'):t('Phóng to','Zoom in'))
 stage.scrollTop=stage.scrollLeft=0
}
zoom.onclick=photo.onclick=()=>scale(!stage.classList.contains('expanded'))
close.onclick=()=>viewer.close()
back.onclick=()=>show(at-1);forward.onclick=()=>show(at+1)
viewer.onkeydown=e=>{if(e.key==='ArrowLeft')back.click();if(e.key==='ArrowRight')forward.click()}
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
function render(group){
 shown=data.filter(r=>!group||r[1]===group)
 Array.from(filters.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===group)))
 track.replaceChildren()
 shown.forEach(([n,g,title,detail],i)=>{
 const card=document.createElement('button')
 card.className='rs-card'
 card.innerHTML=`<span class="rs-picture" style="--image:url(result${n}.webp)"><img loading="lazy" src="result${n}.webp" alt=""><span class="rs-plus"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M7 10h6M10 7v6"/></svg></span></span><span class="rs-label"><strong>${title}</strong><span>${g===1?t('Thị thực châu Âu','European visa'):detail}</span></span>`
 card.onclick=()=>show(i);track.append(card)
 })
 track.scrollLeft=0;sync()
}
function move(dir){
 const max=track.scrollWidth-track.clientWidth
 const step=track.children[1].offsetLeft-track.children[0].offsetLeft
 const x=track.scrollLeft
 track.scrollTo({left:dir>0&&x>=max-2?0:dir<0&&x<=2?max:x+step*dir,behavior:reduce?'instant':'smooth'})
}
function sync(){
 clearInterval(timer)
 const scroll=track.scrollWidth>track.clientWidth+2
 root.querySelector('.rs-tools').hidden=!scroll
 pause.textContent=paused?t('▷  Tiếp tục','▷  Play'):t('Ⅱ  Tạm dừng','Ⅱ  Pause')
 if(scroll&&!paused)timer=setInterval(()=>{
 if(visible&&!document.hidden&&!document.querySelector('dialog[open]')&&!hover&&!touch&&!track.matches(':focus-within'))move(1)
 },4500)
}
groups.forEach((label,i)=>{
 const b=document.createElement('button');b.textContent=label
 b.onclick=()=>render(i);filters.append(b)
})
prev.onclick=()=>{move(-1);sync()};next.onclick=()=>{move(1);sync()}
pause.onclick=()=>{paused=!paused;sync()}
track.onmouseenter=()=>{if(matchMedia('(hover:hover)').matches)hover=true}
track.onmouseleave=()=>hover=false
track.ontouchstart=()=>touch=true
track.ontouchend=track.ontouchcancel=()=>{touch=false;sync()}
render(0)
window.addEventListener('resize',sync)
if('IntersectionObserver' in window)new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(root)
})()
