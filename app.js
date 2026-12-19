const $=s=>document.querySelector(s),modal=$('dialog'),box=$('article'),read=file=>fetch(file+'.json').then(r=>r.json())
$('#menu').onclick=()=>$('nav').classList.toggle('open')
$('nav').onclick=()=>$('nav').classList.remove('open')
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d').trim()
function add(parent,tag,text,cls='',key=''){
let e=document.createElement(tag);e.textContent=text;e.className=cls;if(key)e.href='#'+key;parent.append(e);return e
}
let query=''
$('form').onsubmit=e=>{e.preventDefault();query='';location.hash='visa'}
$('dialog button').onclick=()=>modal.close()
modal.onclose=()=>{if(!['','#other','#contact'].includes(location.hash))history.replaceState(null,'',location.pathname+location.search)}
Promise.all([read('data'),read('blog')]).then(([pages,posts])=>{
let db={},visa={}
pages.forEach(([url,title,rows],i)=>{
let k=url.split('/').at(-2);if(en&&englishNames[i])title=englishNames[i]+(k.startsWith('visa-')?' visa':'')
db[k]=[title,rows,i]
if(k.startsWith('visa-'))visa[k]=title
if(i>=24&&i<=29||i===37||i===38)add($('.links'),'a',title,'',k)
})
const guides=['South Korean visa application process','Documents for a South Korean visa','Preparing your South Korean visa application']
if(en)Object.keys(posts).slice(0,3).forEach((key,i)=>posts[key][0]=guides[i])
Object.keys(posts).slice(0,3).forEach(k=>add($('#news'),'a',posts[k][0],'',k))
;[['nhat-ban','31.webp','🇯🇵'],['han-quoc','28.webp','🇰🇷'],['trung-quoc','06.jpg','🇨🇳'],['my','07.jpg','🇺🇸']].forEach(([slug,img,flag])=>{
let a=add($('.grid'),'a','','card','visa-'+slug)
add(a,'img','').src=img;add(a,'i',flag);add(add(a,'b',visa['visa-'+slug]),'span','↗')
})
motion()
async function route(){
let k=location.hash.slice(1)
if(!['visa','blog'].includes(k)&&!Object.hasOwn(db,k)&&!Object.hasOwn(posts,k)){modal.close();return}
box.replaceChildren();if(!modal.open)modal.showModal();modal.scrollTop=0
if(k==='visa'||k==='blog'){
let v=k==='visa'
$('dialog b').textContent=v?tr('Tìm điểm đến','Find a destination'):tr('Cẩm nang visa','Visa guides')
if(en&&!v)add(box,'p','Archive in Vietnamese. Open a guide for translation options.')
let input=add(box,'input',''),list=add(box,'div','')
input.placeholder=v?tr('Nhập tên quốc gia hoặc vùng lãnh thổ','Country or region'):tr('Tìm theo tiêu đề bài viết','Search guide titles')
input.value=v?query:'';query=''
let limit=30
function render(){
list.replaceChildren()
let q=norm(input.value),keys=Object.keys(v?visa:posts).filter(x=>norm(v?visa[x]:posts[x][0]).includes(q))
if(v)keys.sort((a,b)=>visa[a].localeCompare(visa[b],'vi'))
add(list,'p',keys.length?keys.length+(v?tr(' điểm đến',' destination(s)'):tr(' bài viết',' guides')):tr('Không tìm thấy kết quả. Hãy thử từ khóa khác.','No results. Try a different search.'))
keys.slice(0,limit).forEach(x=>add(list,'a',v?visa[x]:posts[x][0],'item',x))
if(keys.length>limit)add(list,'button',tr('Xem thêm ↓','Show more ↓'),'more').onclick=()=>{limit+=50;render()}
}
input.oninput=()=>{limit=30;render()};render();input.focus();return
}
let isPost=Object.hasOwn(posts,k)
$('dialog b').textContent=isPost?tr('Cẩm nang visa','Visa guides'):'Visa Viettin'
if(isPost||visa[k])add(box,'a',isPost?tr('← Tất cả bài viết','← All guides'):tr('← Tất cả điểm đến','← All destinations'),'more',isPost?'blog':'visa')
let [title,rows,i]=isPost?posts[k]:db[k]
add(box,'h2',title)
if(isPost){rows=(await read('posts'+rows))[k];if(location.hash!=='#'+k)return}
if(en&&visa[k])add(box,'p','Planning a trip to '+englishNames[i]+'? Tell Viettin your nationality, travel dates and purpose of travel. We can review your plans and help you organise supporting documents.')
if(en&&!isPost&&serviceCopy[i-24])add(box,'p',serviceCopy[i-24])
add(box,'p',en?'Please confirm current requirements before applying.':'Thông tin từ Visa Viettin. Vui lòng xác nhận quy định hiện hành trước khi nộp hồ sơ.')
let z=add(box,'a',tr('Tư vấn qua Zalo ↗','Chat on Zalo ↗'),'btn');z.href='https://zalo.me/118135195815352243'
let content=box
if(en){
 const a=add(box,'a','Translate original page with Google Translate ↗','more')
 a.href='https://translate.google.com/translate?sl=vi&tl=en&u='+encodeURIComponent('https://visaviettin.vn/'+k+'/')
 a.target='_blank';a.rel='noopener noreferrer'
 add(box,'p','Machine translation may contain errors. Check the Vietnamese original for accuracy.')
 content=add(box,'details','');add(content,'summary','Read Vietnamese original');content.lang='vi'
}
for(let [tag,t] of rows){
if(!isPost&&norm(t)==='dang ky tu van')continue
if(tag==='h1'&&norm(t).includes(norm(title)))continue
add(content,tag.startsWith('h')?'h3':tag==='li'?'li':'p',t)
}
add(box,'a',tr('Gọi 0931 754 444','Call 0931 754 444'),'btn').href='tel:0931754444'
}
window.onhashchange=route;route()
}).catch(()=>add($('header'),'a',tr('Tải lại dữ liệu','Reload')).href=location.href)
