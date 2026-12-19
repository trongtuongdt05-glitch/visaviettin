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
 card.innerHTML=`<span class="rs-picture" style="--image:url(result${n}.webp)"><img draggable="false" src="result${n}.webp" alt=""><span class="rs-plus"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M7 10h6M10 7v6"/></svg></span></span><span class="rs-label"><strong>${title}</strong><span>${g===1?t('Thị thực châu Âu','European visa'):detail}</span></span>`
 card.onclick=()=>show(i);track.append(card)
 })
 layout()
}
let x=0,cycle=0,step=0,frame=0,last=0,glide=null,drag=null,moved=false
const viewport=document.createElement('div')
viewport.className='rs-window'
track.before(viewport);viewport.append(track)
const speed=102 // CSS pixels per second
function paint(){
 if(cycle)x=((x%cycle)+cycle)%cycle
 track.style.transform='translate3d('+(-x)+'px,0,0)'
}
function layout(){
 cancelAnimationFrame(frame);frame=0;glide=null
 track.querySelectorAll('[data-copy]').forEach(c=>c.remove())
 const gap=parseFloat(getComputedStyle(track).columnGap)||0
 step=track.firstElementChild.getBoundingClientRect().width+gap
 cycle=step*shown.length-gap>viewport.clientWidth+1?step*shown.length:0
 if(cycle)Array.from(track.children).forEach((c,i)=>{
  const clone=c.cloneNode(true);clone.dataset.copy='1';clone.tabIndex=-1;clone.setAttribute('aria-hidden','true')
  clone.onclick=()=>show(i);track.append(clone)
 })
 x=0;paint();sync()
}
function tick(now){
 frame=0
 const dt=Math.min(50,now-last);last=now
 if(glide){
 const f=Math.min(1,(now-glide.time)/390)
 x=glide.start+glide.delta*(1-(1-f)**3)
 if(f===1)glide=null
 }else x+=speed*dt/1000
 paint();schedule()
}
function schedule(){
 const run=cycle&&!drag&&visible&&!document.hidden&&!document.querySelector('dialog[open]')&&(glide||(!paused&&!hover&&!track.querySelector(':focus-visible')))
 if(run&&!frame)frame=requestAnimationFrame(tick)
 if(!run&&frame){cancelAnimationFrame(frame);frame=0}
}
function move(dir){
 if(!cycle)return
 if(reduce){x+=dir*step;paint();return}
 glide={time:performance.now(),start:x,delta:step*dir};sync()
}
function sync(){
 root.querySelector('.rs-tools').hidden=!cycle
 pause.textContent=paused?t('▷  Tiếp tục','▷  Play'):t('Ⅱ  Tạm dừng','Ⅱ  Pause')
 last=performance.now();schedule()
}
track.onpointerenter=e=>{if(e.pointerType==='mouse'){hover=true;sync()}}
track.onpointerleave=()=>{hover=false;sync()}
track.onpointerdown=e=>{
 moved=false
 if(!cycle||e.button!==0)return
 glide=null;drag={id:e.pointerId,start:e.clientX,x};sync()
}
track.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return
 const d=drag.start-e.clientX
 if(!moved&&Math.abs(d)<6)return
 moved=true;track.setPointerCapture(e.pointerId);x=drag.x+d;paint()
}
track.onpointerup=track.onpointercancel=()=>{drag=null;sync()}
track.addEventListener('click',e=>{if(moved&&e.detail){e.preventDefault();e.stopPropagation()}moved=false},true)
track.onfocusin=e=>{
 if(cycle&&e.target.matches(':focus-visible')){x=Array.from(track.children).indexOf(e.target)*step;paint()}
 sync()
}
track.onfocusout=()=>requestAnimationFrame(sync)
document.addEventListener('visibilitychange',sync)
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('close',sync))
groups.forEach((label,i)=>{
 const b=document.createElement('button');b.textContent=label
 b.onclick=()=>render(i);filters.append(b)
})
prev.onclick=()=>{move(-1);sync()};next.onclick=()=>{move(1);sync()}
pause.onclick=()=>{paused=!paused;glide=null;sync()}
render(0)
window.addEventListener('resize',layout)
if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(root)
})()
;(()=>{
const lang=document.documentElement.lang==='en-GB'?1:0
const L=(vi,en)=>lang?en:vi
const benefits=[
['M12 2 3 6v6q0 6 9 10 9-4 9-10V6Z M8 12l3 3 5-6','Bảo mật thông tin','Data privacy','Thông tin cá nhân và giấy tờ của bạn được bảo mật trong quá trình tư vấn.','Your documents and personal information are kept confidential throughout your consultation.'],
['M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2','Tiết kiệm thời gian','Save time','Bạn nhận danh sách giấy tờ theo mục đích chuyến đi để chuẩn bị ngay từ đầu.','Get a document checklist tailored to the purpose of your trip.'],
['M3 13V11a9 9 0 0 1 18 0v6q0 4-7 4M3 12h4v6H3zM17 12h4v6h-4z','Hỗ trợ từng bước','Ongoing support','Chuyên viên hướng dẫn từ lúc điền đơn đến khi theo dõi kết quả.','Get guidance from filling out your forms to checking your application status.'],
['M5 3h10l4 4v14H5zM14 3v6h5M8 14l3 3 5-6','Rà soát trước khi nộp','Document review','VietTin đối chiếu thông tin trên đơn và giấy tờ để phát hiện điểm chưa khớp.','We check your forms against your documents for inconsistencies.'],
['M15 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21v-2a8 6 0 0 1 12-5M15 18l2 2 5-6','Tư vấn theo từng hồ sơ','Personal advice','Chuyên viên phân tích điểm mạnh và những phần cần bổ sung theo hoàn cảnh của bạn.','An adviser identifies the strengths of your case and any missing evidence.'],
['M5 2h14v20l-3-2-4 2-4-2-3 2ZM9 7h6M9 11h6M9 15h3','Chi phí rõ ràng','Clear pricing','Bạn được giải thích các khoản phí và phạm vi hỗ trợ trước khi chọn dịch vụ.','Review the fees and scope of support before choosing a service.']]
const brands=[['trung-nguyen-logo','Trung Nguyên Coffee'],['trung-nam-group','Trungnam Group'],['sysmex-company','Sysmex'],['lotus-ricelutus-rice','Lotus Rice'],['viet-hung-packaging','Việt Hưng Packaging'],['trung-thuy-group','Trung Thủy Group']]
const why=document.createElement('section'),partners=document.createElement('section')
why.id='why-viettin';partners.id='partners'
why.innerHTML=`<div class="vt-portrait"><img src="viettin-about.webp" loading="lazy" alt=""><div><span>VISA VIETTIN</span><b>${L('Tiếp bước dấu chân Việt','With you on every journey')}</b></div></div>
<div class="vt-info"><small>${L('Về chúng tôi','About us')}</small><h2>${L('Tại sao chọn','Why choose')} <span>Visa VietTin?</span></h2>
<div class="vt-benefits">${benefits.map(b=>`<div><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${b[0]}"/></svg><div><h3>${b[1+lang]}</h3><p>${b[3+lang]}</p></div></div>`).join('')}</div>
<a class="btn" href="https://zalo.me/118135195815352243">${L('Trao đổi với chuyên viên','Chat with an adviser')} ↗</a></div>`
partners.innerHTML=`<small>${L('Đồng hành cùng doanh nghiệp','Working together')}</small><h2>${L('<span>Đối tác</span> của Visa VietTin','Visa VietTin <span>partners</span>')}</h2>
<div class="vt-logos">${brands.map(([file,name])=>`<div><img src="${file}.jpg" alt="${name}" title="${name}" loading="lazy"></div>`).join('')}</div>`
document.getElementById('results').after(why,partners)
})()
