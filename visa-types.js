;(()=>{
const L=(vi,en)=>document.documentElement.lang==='en-GB'?en:vi
const icon=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'
const options=[
[L('Visa du lịch','Tourist visa'),L('Khám phá, nghỉ dưỡng','Holidays and sightseeing'),'M3 8h18v13H3z M8 8V4h8v4 M7 9v11M17 9v11',L('Lịch trình du lịch','Travel plans'),[
 L('Lịch trình dự kiến theo ngày và thành phố','Proposed dates and cities'),
 L('Thông tin nơi lưu trú và phương án di chuyển','Accommodation and transport plans'),
 L('Dự toán chi phí và người chi trả cho chuyến đi','Estimated expenses and who will cover them')]],
[L('Visa công tác','Business visa'),L('Gặp đối tác, dự hội nghị','Meetings and conferences'),'M2 7h20v14H2z M8 7V3h8v4 M2 11l10 4 10-4 M12 13v4',L('Mục đích công tác','Business purpose'),[
 L('Thư mời của đối tác hoặc xác nhận tham dự sự kiện','Invitation from the host or event registration'),
 L('Quyết định cử đi công tác và lịch làm việc','Assignment letter and business itinerary'),
 L('Xác nhận bên chịu chi phí đi lại, lưu trú','Details of who pays for travel and accommodation')]],
[L('Visa thăm thân','Family visit visa'),L('Thăm người thân ở nước ngoài','Visiting relatives abroad'),'M15 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M3 21v-2a8 6 0 0 1 12-5 M18 15c-4-4-7 1 0 6 7-5 4-10 0-6',L('Người mời và quan hệ gia đình','Host and family relationship'),[
 L('Thư mời ghi thời gian, địa chỉ và thông tin liên hệ','Invitation with dates, address and contact details'),
 L('Giấy tờ thể hiện quan hệ với người mời, như giấy khai sinh','Evidence of relationship, such as a birth certificate'),
 L('Thông tin cư trú và cam kết hỗ trợ của người mời nếu có','Host residence information and any sponsorship details')]],
[L('Visa du học','Student visa'),L('Theo học tại trường nước ngoài','Studying abroad'),'M2 9l10-5 10 5-10 5z M6 11v6q6 5 12 0v-6 M22 9v8',L('Nhập học và khóa học','Admission and course'),[
 L('Thư mời nhập học hoặc xác nhận của trường theo hướng dẫn của nước đến','Admission letter or enrolment confirmation as specified by the destination'),
 L('Thông tin khóa học, học phí và ngày khai giảng','Course details, fees and start date'),
 L('Xác nhận học bổng hoặc thông tin người tài trợ nếu có','Scholarship confirmation or sponsor information, if applicable')]]
]
const root=document.createElement('section')
root.id='visa-types'
document.getElementById('popular').after(root)
root.innerHTML=`<small>Visa VietTin</small><h2>${L('Các loại visa phổ biến','Popular visa types')}</h2>
<p>${L('Chọn mục đích chuyến đi để xem những giấy tờ bạn có thể cần chuẩn bị.','Choose your travel purpose to explore the suggested documents.')}</p>
<div class="types-row" role="group" aria-label="${L('Mục đích chuyến đi','Travel purpose')}"></div>
<div class="docs-box"><div class="docs-side"><h3>${L('Hồ sơ làm visa','Visa documents')}</h3><strong aria-live="polite"></strong>
<p>${L('Danh sách chỉ để tham khảo. Hãy kiểm tra yêu cầu của cơ quan cấp visa theo điểm đến và trường hợp của bạn.','This checklist is a guide. Check with the issuing authority for your destination and circumstances.')}</p>
<a href="/dich-vu-visa">${L('Tra cứu theo điểm đến','Browse by destination')} →</a>
<a href="https://zalo.me/118135195815352243">${L('Tư vấn qua Zalo','Chat on Zalo')} ↗</a></div>
<div class="docs-list"><div class="docs-status"><span role="status"></span><button type="button">${L('Bỏ chọn tất cả','Clear all')}</button></div><progress max="1" value="0"></progress><div id="docs-items"></div></div></div>`
const get=s=>root.querySelector(s)
const selected=options.map(()=>new Set())
let active=0
function update(){
 const total=root.querySelectorAll('input').length,n=selected[active].size
 const label=L('Đã chuẩn bị','Prepared')+' '+n+'/'+total
 get('[role=status]').textContent=label
 const p=get('progress');p.max=total;p.value=n;p.setAttribute('aria-label',label)
 get('.docs-status button').disabled=!n
}
function select(i){
 active=i
 const study=i===3
 Array.from(get('.types-row').children).forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 const [title,,,category,items]=options[i]
 get('.docs-side strong').textContent=title
 const groups=[[category,items],[L('Giấy tờ nhân thân','Identity documents'),[
 L('Hộ chiếu hiện tại và hộ chiếu cũ nếu được yêu cầu','Current passport and previous passports if requested'),
 L('Ảnh theo quy cách của nơi tiếp nhận hồ sơ','Photo meeting the application centre’s specifications'),
 L('Xác nhận cư trú hoặc giấy tờ hộ tịch nếu cần','Residence or civil status records if needed')]],
 [L('Tài chính','Finances'),[
 L('Sao kê tài khoản hoặc xác nhận số dư phù hợp với nguồn tiền','Account statements or confirmation of available funds'),
 study?L('Chứng từ về nguồn chi trả học phí và sinh hoạt phí','Evidence of funds for tuition and living expenses'):L('Chứng từ thu nhập hoặc hồ sơ tài trợ nếu có','Income evidence or sponsorship records if applicable')]],
 study?[L('Quá trình học tập','Academic background'),[L('Học bạ, bảng điểm hoặc bằng cấp liên quan','Relevant school records, transcripts or qualifications'),L('Chứng chỉ ngoại ngữ nếu được yêu cầu','Language certificate if requested')]]:
 [L('Công việc hoặc học tập','Employment or studies'),[L('Giấy tờ phù hợp với tình trạng hiện tại, như hợp đồng lao động, đăng ký kinh doanh, quyết định nghỉ hưu hoặc xác nhận sinh viên','Evidence of current status, such as employment, business registration, retirement or enrolment records'),L('Xác nhận nghỉ phép hoặc nghỉ học nếu áp dụng','Employer or school leave approval if applicable')]]]
 const list=get('#docs-items');list.replaceChildren()
 groups.forEach(([heading,lines],g)=>{
 const block=document.createElement('details');block.open=g===0
 const summary=document.createElement('summary');summary.textContent=heading;block.append(summary)
 lines.forEach((line,j)=>{
 const label=document.createElement('label'),check=document.createElement('input'),key=g+'-'+j
 check.type='checkbox';check.checked=selected[i].has(key)
 check.onchange=()=>{selected[i][check.checked?'add':'delete'](key);update()}
 label.append(check,document.createTextNode(line));block.append(label)
 })
 list.append(block)
 })
 update()
}
options.forEach(([name,desc,path],i)=>{
 const b=document.createElement('button')
 b.type='button';b.setAttribute('aria-controls','docs-items')
 b.innerHTML=icon(path)+'<strong>'+name+'</strong><span>'+desc+'</span>'
 b.onclick=()=>{select(i);if(matchMedia('(max-width:680px)').matches)get('.docs-box').scrollIntoView({block:'nearest'})}
 get('.types-row').append(b)
})
get('.docs-status button').onclick=()=>{selected[active].clear();root.querySelectorAll('input').forEach(x=>x.checked=false);update()}
select(0)
})()
;(()=>{
const hero=document.querySelector('.hero'),control=document.getElementById('hero-motion')
if(!hero||!control)return
function update(){
 const stopped=hero.classList.contains('still')
 control.textContent=stopped?'▶':'Ⅱ'
 control.title=document.documentElement.lang==='vi'?(stopped?'Tiếp tục chuyển động nền':'Tạm dừng chuyển động nền'):(stopped?'Play background motion':'Pause background motion')
 control.setAttribute('aria-label',control.title)
}
control.onclick=()=>{hero.classList.toggle('still');update()}
control.hidden=false;update()
})()
