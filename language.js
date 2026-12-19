let en=false
try{en=localStorage.getItem('viettin-lang')==='en'}catch{}
const chosen=new URLSearchParams(location.search).get("lang");if(chosen==="vi"||chosen==="en")en=chosen==="en"
const tr=(vi,uk)=>en?uk:vi
document.querySelectorAll('[data-lang]').forEach(b=>{
 b.setAttribute('aria-pressed',String(b.dataset.lang===tr('vi','en')))
 b.onclick=()=>{
 if(b.getAttribute('aria-pressed')==='true')return
 try{localStorage.setItem('viettin-lang',b.dataset.lang)}catch{}
 const url=new URL(location.href);url.searchParams.set('lang',b.dataset.lang);location.replace(url)
 }
})
const englishNames='Saudi Arabia|India|South Korea|Hong Kong|Japan|China|United Kingdom|Denmark|Germany|Netherlands|Norway|France|Finland|Spain|Sweden|Switzerland|Italy|Portugal|Canada|United States|Egypt|South Africa|New Zealand|Australia|Company registration|Exchange a foreign driving licence in Vietnam|Vietnam visa extension|Vietnam work permit|APEC Business Travel Card|Vietnam temporary residence card|About Viettin|Contact us|||||Privacy policy|Passport advice|Vietnam entry approval letter|Israel|Russia|Pakistan|Dubai|Taiwan|Bangladesh|Czechia|Bulgaria|Türkiye|Hungary|Belgium|Slovenia|Ukraine|Cyprus|Lithuania|Liechtenstein|Iceland|Slovakia|Greece|Austria|Cuba|Brazil|Mexico'.split('|')
const serviceCopy=[
'We help you organise company details, proposed activities and founder information for a registration consultation.',
'Tell us where your licence was issued, its expiry date and where you live in Vietnam so we can review your options.',
'Share your current visa type, expiry date and planned length of stay to discuss an extension.',
'We help employers and applicants review job details, qualifications and supporting documents.',
'We help business travellers organise their company and travel information for an APEC card enquiry.',
'Tell us about your sponsor, current immigration status and planned stay in Vietnam.',
'We advise travellers on visa applications, review supporting documents and follow up through the decision stage.'
]
serviceCopy[13]='Let us know whether you need a first passport, renewal or replacement and when you intend to travel.'
serviceCopy[14]='We help hosts and visitors organise the intended travel dates, entry point and sponsor details.'
if(en){
 document.querySelectorAll('[data-uk]').forEach(el=>el.textContent=el.dataset.uk)
 document.documentElement.lang='en-GB'
 document.title=document.querySelector('.page-name h1')?.textContent+' | Visa VietTin'
 if(!document.querySelector('.page-name'))document.title='Visa Viettin | International visa services'
 const labels={'nav a':['Visas','Other services','About us','Visa guides','Contact'],'.lead small':['International visa services'],'.lead h1':['YOUR JOURNEY<br><em>WITH VIETTIN</em>'],'.lead p':['From your first document check to the final decision, Viettin helps you through each step of your visa application.'],'form button':['Find your destination　↗'],'.stamp':['VISA VIETTIN <span>✈</span> JAPAN'],'.stub div:first-child':['Featured destination<strong>Japan</strong>'],'.stats div':['<b>47</b>Destinations','<b>08</b>Other services','<b>1,400+</b>Visa guides'],'.stats a':['Explore　↓'],'#popular small':['Visa services'],'section h2':['Popular destinations','Other services','Visa guides'],'.row .more':['All destinations　→','All guides　→']}
 for(const [s,values] of Object.entries(labels))document.querySelectorAll(s).forEach((el,i)=>el.innerHTML=values[i])
 if(document.querySelector('dialog button'))document.querySelector('dialog button').ariaLabel='Close'
}
function motion(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const ticket=document.querySelector('.ticket')
 if(matchMedia('(pointer:fine)').matches){
 ticket.onpointermove=e=>{const r=ticket.getBoundingClientRect();ticket.style.setProperty('--y',((e.clientX-r.left)/r.width-.5)*15+'deg');ticket.style.setProperty('--x',(.5-(e.clientY-r.top)/r.height)*12+'deg')}
 ticket.onpointerleave=()=>ticket.removeAttribute('style')
 }
 const io=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{if(isIntersecting){target.classList.add('reveal');io.unobserve(target)}}))
 document.querySelectorAll('.grid,.links').forEach(row=>Array.from(row.children).forEach((el,i)=>{el.style.setProperty('--delay',(i%4)*.065+'s');io.observe(el)}))
}
