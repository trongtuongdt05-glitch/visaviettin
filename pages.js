document.getElementById('menu').onclick=()=>document.querySelector('nav').classList.toggle('open')
const input=document.getElementById('search')
if(input){
 const rows=Array.from(document.querySelectorAll('.catalog a')),more=document.getElementById('more')
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d').trim()
 const words=rows.map(a=>norm(a.textContent+' '+a.pathname.replaceAll('-',' ')))
 let max=48
 const render=()=>{
 let n=0
 rows.forEach((r,i)=>r.hidden=!words[i].includes(norm(input.value))||++n>max)
 document.getElementById('count').textContent=n+tr(' kết quả',' results')
 more.hidden=n<=max
 }
 if(en)input.placeholder='Search…'
 input.oninput=()=>{max=48;render()};more.onclick=()=>{max+=48;render()};render()
}
