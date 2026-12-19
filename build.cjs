const fs=require('node:fs'),read=f=>fs.readFileSync(f,'utf8'),save=(name,body)=>fs.writeFileSync('dist/'+name,body)
fs.mkdirSync('dist',{recursive:true})
const pages=require('./data.json'),blog=require('./blog.json'),flags=require('./flags.json')
for(const f of fs.readdirSync('.'))if(/^[\w.-]+\.(png|svg|webp|jpg|css|ttf|js|txt)$/.test(f)||['data.json','blog.json'].includes(f))fs.copyFileSync(f,'dist/'+f)
const e=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const cap=s=>s.trim().replace(/^([^\p{L}]*)(\p{L})/u,(_,p,c)=>p+c.toUpperCase())
const names=read('language.js').match(/const englishNames='([^']+)'/)[1].split('|')
const url=k=>({visa:'dich-vu-visa',blog:'bai-viet',contact:'lien-he',other:'dich-vu-khac',popular:'#popular'}[k]||k)
const linkify=h=>h.replace(/href="#([^"]*)"/g,(_,k)=>'href="/'+url(k)+'"')
const source=read('index.html')
const shell=linkify(source.slice(0,source.indexOf('</header>')+9)).replace('Dịch vụ visa ⌄','Dịch vụ visa')
const foot=linkify(source.match(/<footer[\s\S]*?<\/footer>/)[0]).replace('href="/"','href="/"').replace('href="/"><span data-uk="Back to top"','href="#top"><span data-uk="Back to top"')
const home=linkify(source).replace('Dịch vụ visa ⌄','Dịch vụ visa').replace('<script src="app.js">','<script src="legacy.js"></script><script src="app.js">')
const app=read('app.js')
save('app.js',app.slice(0,app.indexOf('async function route()')).replace("e.href='#'+key","e.href='/'+key").replace("location.hash='visa'","location.assign('/dich-vu-visa')")+'\n})')
save('index.html',home)
save('legacy.js',`const old=location.hash.slice(1);if(old==='visa'||old==='blog'||(/^[a-z0-9-]+$/.test(old)&&!['popular','other','contact','results','partners','why-viettin','top'].includes(old)))location.replace('/'+({visa:'dich-vu-visa',blog:'bai-viet'}[old]||old)+location.search)`)
const visas=[],services=[],posts=[],paths=new Set()
const codes='sa in kr hk jp cn gb dk de nl no fr fi es se ch it pt ca us eg za nz au il ru pk ae tw bd cz bg tr hu be si ua cy lt li is sk gr at cu br mx'.split(' ')
const entries=pages.map(([u,title,rows],i)=>{
 const k=u.split('/').at(-2),v=k.startsWith('visa-'),item={k,title:i===36?'Chính sách bảo mật':title,uk:(names[i]||title)+(v?' visa':''),rows,i}
 if(v){item.flag=codes[visas.length];visas.push(item)}
 else if((i>=24&&i<=29)||i===37||i===38)services.push(item)
 return item
})
for(const [c,b] of Object.entries(flags))fs.writeFileSync('dist/flag-'+c+'.png',Buffer.from(b,'base64'))
for(const [k,[title,id]] of Object.entries(blog))posts.push({k,title:cap(title),id})
const bi=(vi,uk)=>'<span data-uk="'+e(uk||vi)+'">'+e(vi)+'</span>'
const flag=item=>item.flag?'<img class="country" alt="" src="/flag-'+item.flag+'.png">':''
const card=o=>'<a class="route" href="/'+o.k+'">'+flag(o)+bi(o.title,o.uk)+'<b>↗</b></a>'
const groups={visa:['Dịch vụ visa','Visa services','dich-vu-visa'],service:['Dịch vụ khác','Other services','dich-vu-khac'],blog:['Cẩm nang visa','Visa guides','bai-viet'],info:['Visa VietTin','Visa VietTin','']}
const us=[
['h2','Du lịch, thăm thân hay công tác?'],
['p','Nếu bạn dự định đi Mỹ ngắn ngày, hãy bắt đầu bằng mục đích chính của chuyến đi. Việc này giúp bạn chọn đúng nhóm thị thực và giải thích lịch trình nhất quán trong hồ sơ.'],
['h3','Du lịch và thăm thân · B-2'],
['p','Bạn có thể bắt đầu bằng những thành phố muốn đến, số ngày ở mỗi nơi và dự kiến chi phí. Nếu thăm người thân, hãy ghi rõ mối quan hệ, nơi lưu trú và ai sẽ chi trả cho chuyến đi.'],
['h3','Công tác ngắn hạn · B-1'],
['p','Với chuyến đi dự hội nghị, gặp đối tác hoặc đàm phán hợp đồng, hãy ghi lại tên đơn vị tổ chức, thời gian, địa điểm và vai trò của bạn. Visa diện khách thăm không cho phép bạn nhận việc làm tại Mỹ.'],
['h2','Chuẩn bị gì trước khi điền DS-160?'],
['li','Đối chiếu họ tên, ngày sinh và thông tin hộ chiếu để tránh nhập sai.'],
['li','Ghi lại thời gian dự kiến đi và về, địa chỉ lưu trú và nguồn chi phí.'],
['li','Tập hợp thông tin về công việc, quá trình học tập và các chuyến đi trước đây để tra cứu khi cần.'],
['p','Đây là danh sách gợi ý để chuẩn bị thông tin. Giấy tờ cần mang theo phụ thuộc vào hướng dẫn chính thức và trường hợp của bạn.'],
['h2','Các bước chuẩn bị hồ sơ'],
['h3','01 · Hoàn thành đơn điện tử'],
['p','Điền đơn DS-160 với thông tin trung thực. Sau khi gửi, lưu và in trang xác nhận để mang đến buổi phỏng vấn.'],
['h3','02 · Kiểm tra hướng dẫn tại nơi nộp'],
['p','Tra cứu cách thanh toán, lịch hẹn và yêu cầu phỏng vấn tại cơ quan đại diện Hoa Kỳ nơi bạn nộp hồ sơ. Kiểm tra lại hướng dẫn trước ngày hẹn.'],
['h3','03 · Rà soát trước cuộc hẹn'],
['p','Kiểm tra hộ chiếu, trang xác nhận và giấy tờ được yêu cầu. Hãy sẵn sàng trình bày ngắn gọn mục đích chuyến đi, khả năng chi trả và kế hoạch trở về.'],
['h2','Những câu hỏi thường gặp'],
['h3','Có nên mua vé trước khi được cấp visa?'],
['p','Bộ Ngoại giao Hoa Kỳ khuyến nghị chờ đến khi có visa mới chốt kế hoạch và mua vé.'],
['h3','Visa VietTin có quyết định kết quả không?'],
['p','Quyết định thuộc về viên chức lãnh sự. VietTin hỗ trợ kiểm tra tính nhất quán của hồ sơ và hướng dẫn bạn chuẩn bị thông tin cho buổi hẹn.']]
const usEn=[['h2','Planning a short visit'],['p','B-2 covers tourism and family visits. B-1 includes business meetings and conferences. A visitor visa does not permit employment in the US.'],['h2','Preparing your application'],['li','Check your passport details and gather your travel history.'],['li','Outline your itinerary, expected expenses and who will cover them.'],['li','Complete the DS-160 online and print the confirmation page.'],['li','Check local instructions on fees, appointments and interview documents.'],['h2','Before booking travel'],['p','Wait until you have a visa before buying tickets. The consular officer makes the decision. VietTin can help you prepare and review your information.']]
const official='<div class="official"><a target="_blank" rel="noopener" href="https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html">'+bi('Hướng dẫn của Bộ Ngoại giao Hoa Kỳ ↗','US Department of State guidance ↗')+'</a><a target="_blank" rel="noopener" href="https://ceac.state.gov/GenNIV/">DS-160 ↗</a></div>'
function body(rows,title){
 let html='',list=false,j=0,toc=[]
 for(let [tag,s] of rows){
 s=s.trim().replace(/\s+([,.!?])/g,'$1')
 if(!s||s.toLowerCase()===title.toLowerCase()||/^đăng k[ýí] tư vấn( ngay)?$/i.test(s))continue
 if(tag==='li'){if(!list)html+='<ul>';list=true;html+='<li>'+e(s.replace(/^[✓•]\s*/,''))+'</li>';continue}
 if(list){html+='</ul>';list=false}
 if(/^h[12]$/.test(tag)){
 const id='muc-'+(++j);toc.push('<a href="#'+id+'">'+e(cap(s))+'</a>');html+='<h3 id="'+id+'">'+e(cap(s))+'</h3>'
 }else if(/^h/.test(tag)||/^visa (du lịch|thăm thân|công tác)$/i.test(s))html+='<h4>'+e(cap(s))+'</h4>'
 else html+='<p>'+e(s)+'</p>'
 }
 return (toc.length>1?'<details class="contents"><summary>'+bi('Mục lục','Contents')+'</summary>'+toc.join('')+'</details>':'')+'<div class="copy">'+html+(list?'</ul>':'')+'</div>'
}
const sidebar='<aside class="help"><img src="/logo.png" alt="Visa VietTin"><h3>'+bi('Trao đổi với chuyên viên','Talk to an adviser')+'</h3><p>'+bi('Cho VietTin biết điểm đến, mục đích và ngày đi dự kiến của bạn.','Tell us your destination, purpose and planned travel dates.')+'</p><a class="btn" href="https://zalo.me/118135195815352243">'+bi('Tư vấn qua Zalo ↗','Chat on Zalo ↗')+'</a><a class="phone" href="tel:0931754444">0931 754 444</a></aside>'
function page(o,kind,intro,desc,main,wide=false){
 const {k,title,uk}=o,[vi,eng,cat]=groups[kind]
 if(!/^[a-z0-9-]+$/.test(k)||paths.has(k))throw Error(k)
 paths.add(k)
 let head=shell.replace(/<title>.*?<\/title>/,'<title>'+e(title)+' | Visa VietTin</title><meta name="description" content="'+e(intro.slice(0,165))+'"><link rel="stylesheet" href="/pages.css">')
 const crumb='<a href="/">'+bi('Trang chủ','Home')+'</a>'+(cat&&cat!==k?'　/　<a href="/'+cat+'">'+bi(vi,eng)+'</a>':'')
 const top='<div class="page-top" id="top"><div class="crumb">'+crumb+'</div><div class="page-name">'+flag(o)+'<h1>'+bi(title,uk)+'</h1></div><p>'+bi(intro,desc)+'</p></div>'
 save(k+'.html',head+top+'<main class="layout'+(wide?' wide':'')+'"><div class="prose">'+main+'</div>'+(wide?'':sidebar)+'</main>'+foot+'<script src="/language.js"></script><script src="/pages.js"></script></html>')
}
const custom={
 'visa-my':'Bạn sang Mỹ để du lịch, thăm người thân hay gặp đối tác? Cùng VietTin chuẩn bị đơn DS-160 và những thông tin cần rà soát trước buổi hẹn.',
 'visa-nhat-ban':'Từ lịch trình Tokyo – Kyoto đến chuyến thăm người thân, VietTin giúp bạn sắp xếp thông tin về nơi ở, lịch di chuyển và người chi trả.',
 'visa-han-quoc':'Bạn tự lên lịch trình hay có người mời tại Hàn Quốc? Hãy bắt đầu với thời gian lưu trú, địa điểm và mục đích từng chặng.',
 'visa-trung-quoc':'Chuẩn bị lịch trình theo từng thành phố tại Trung Quốc. Nếu đi công tác, hãy đối chiếu ngày gặp đối tác với nội dung thư mời.',
 'visa-uc':'Bạn dự định thăm gia đình hay khám phá nước Úc? VietTin cùng bạn rà soát lịch trình và cách trình bày chi phí chuyến đi.',
 'visa-canada':'Hãy bắt đầu bằng dự kiến thời gian lưu trú tại Canada và cách sắp xếp công việc ở Việt Nam trong thời gian bạn đi vắng.',
 've-chung-toi':'Visa VietTin tư vấn hồ sơ thị thực, giấy phép lao động và cư trú cho khách hàng cá nhân và doanh nghiệp.',
 'lien-he':'Trao đổi với Visa VietTin qua điện thoại, email, Zalo hoặc đến văn phòng tại TP.HCM.',
 'privacy-policy':'Cách Visa VietTin tiếp nhận và sử dụng thông tin của bạn.',
 'dang-ky-thanh-lap-doanh-nghiep':'Chuẩn bị thông tin về thành viên sáng lập, ngành nghề và địa chỉ dự kiến của doanh nghiệp.',
 'doi-giay-phep-lai-xe-nuoc-ngoai-sang-vn':'Bắt đầu với quốc gia cấp bằng, hạng bằng và thời hạn còn lại của giấy phép lái xe.',
 'gia-han-visa-viet-nam':'Trao đổi về loại thị thực hiện tại, ngày hết hạn và thời gian dự kiến ở lại Việt Nam.',
 'giay-phep-lao-dong-viet-nam':'Cùng doanh nghiệp và người lao động rà soát vị trí công việc, kinh nghiệm và thông tin bằng cấp.',
 'the-apec':'Tìm hiểu cách chuẩn bị hồ sơ doanh nghiệp và thông tin công tác của người đề nghị cấp thẻ.',
 'the-tam-tru-viet-nam':'Trao đổi về đơn vị bảo lãnh, tình trạng cư trú và thời gian dự kiến sinh sống tại Việt Nam.',
 'tu-van-ho-chieu':'Bạn cần cấp mới, cấp lại hay thay hộ chiếu? Hãy cho biết thời gian dự kiến khởi hành để được hướng dẫn.',
 'xin-cong-van-nhap-canh-viet-nam':'Sắp xếp thông tin đơn vị bảo lãnh, ngày đến và cửa khẩu dự kiến trước khi tư vấn.'}
const notice='<p class="notice">'+bi('Nội dung tham khảo từ kho bài Visa VietTin. Hãy đối chiếu quy định hiện hành với cơ quan có thẩm quyền trước khi nộp hồ sơ.','Vietnamese archive. Check current requirements with the relevant authority before applying.')+'</p>'
const related=items=>'<div class="related"><h3>'+bi('Xem thêm','Explore more')+'</h3>'+items.map(card).join('')+'</div>'
for(const o of entries){
 if(blog[o.k])continue
 const {k,title,uk,flag}=o,usPage=k==='visa-my'
 const kind=flag?'visa':services.includes(o)?'service':'info'
 const place=title.replace(/^Visa /,'')
 const intro=custom[k]||'Bạn dự định đến '+place+' vào thời điểm nào? Xem cách chuẩn bị hồ sơ theo mục đích chuyến đi và những điểm cần kiểm tra trước khi nộp.'
 let content=usPage?official+'<div class="vietnamese">'+body(us,title)+'</div><div class="english">'+body(usEn,title).replaceAll('muc-','en-section-')+'</div>':(kind==='info'?'':notice)+body(o.rows,title)
 if(k==='lien-he')content='<div class="official"><a href="mailto:cskh@visaviettin.vn">cskh@visaviettin.vn</a><a href="tel:0931754444">0931 754 444</a></div>'+content
 if(kind==='visa'){
 const matches=posts.filter(p=>(' '+p.title.toLowerCase()+' ').includes(' '+place.toLowerCase()+' ')).slice(0,3)
 content+=related(matches.length?matches:visas.filter(a=>a!==o).slice(0,3))
 }else if(kind==='service')content+=related(services.filter(a=>a!==o).slice(0,3))
 page(o,kind,intro,flag?'Plan your trip to '+names[o.i]+'. Review your itinerary, purpose of travel and supporting documents with Visa VietTin.':uk+' · Visa VietTin',content)
}
for(const o of posts){
 const rows=require('./posts'+o.id+'.json')[o.k]
 const intro=rows.find(([tag,s])=>tag==='p'&&s.length>35)?.[1]||o.title
 const excerpt=intro.length>150?intro.slice(0,150).replace(/\s+\S*$/,'')+'…':intro
 page(o,'blog',excerpt,'Vietnamese article · Visa VietTin',notice+body(rows,o.title)+related(posts.slice(Math.max(0,posts.indexOf(o)-2),posts.indexOf(o)+3).filter(x=>x!==o).slice(0,2)))
}
function directory(k,kind,list){
 const [title,uk]=groups[kind]
 page({k,title,uk},kind,'Tra cứu '+list.length+(kind==='visa'?' điểm đến':kind==='blog'?' bài viết':' dịch vụ')+' của Visa VietTin.','Browse '+list.length+' '+uk.toLowerCase()+'.','<input id="search" type="search" aria-label="Search" placeholder="Tìm kiếm không dấu…"><p id="count" aria-live="polite"></p><div class="catalog">'+list.map(card).join('')+'</div><button hidden id="more" class="btn">'+bi('Xem thêm','Show more')+'</button>',true)
}
directory('dich-vu-visa','visa',visas.sort((a,b)=>a.title.localeCompare(b.title,'vi')))
directory('bai-viet','blog',posts)
directory('dich-vu-khac','service',services)
console.log(paths.size+' pages plus home')
