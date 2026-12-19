const samples = [
 {id:'cuoi', label:'Thiệp cưới', type:'wedding', name:'Minh Khang', partner:'Ngọc Anh', mark:'K · A', title:'Lễ thành hôn', guest:'Gia đình chị Hà', date:'2027-03-20', time:'18:00', venue:'Tư gia nhà trai', area:'Thủ Dầu Một, Bình Dương', photo:'cuoi', album:['cuoi-di-dao','cuoi','phong-bi'], message:'Gia đình hai họ trân trọng kính mời bạn đến dự lễ thành hôn và dùng bữa cơm thân mật cùng Minh Khang và Ngọc Anh.', hosts:[['Nhà trai','Gia đình ông Nguyễn Văn Hòa và bà Trần Thị Lan'],['Nhà gái','Gia đình ông Lê Văn Thành và bà Phạm Thị Mai']], agenda:[['16:30','Đón khách'],['17:15','Lễ thành hôn'],['18:00','Tiệc mừng']]},
 {id:'an-hoi', label:'Lễ ăn hỏi', type:'wedding', colors:['#fcf2e4','#543025','#8f5037','#805243','#ead6bf'], name:'Gia Huy', partner:'Minh Thư', mark:'H · T', title:'Lễ ăn hỏi', date:'2027-02-21', time:'09:00', venue:'Tư gia nhà gái', area:'Đồng Xoài, Bình Phước', photo:'phong-bi', message:'Gia đình hai họ kính mời bạn đến dự lễ ăn hỏi và chung vui cùng Gia Huy và Minh Thư.', agenda:[['08:30','Đón khách'],['09:00','Lễ ăn hỏi'],['10:00','Dùng tiệc thân mật']]},
 {id:'thoi-noi', label:'Thôi nôi', type:'baby', name:'Bé Minh An', mark:'01', title:'Mừng bé tròn một tuổi', date:'2027-04-03', time:'11:00', venue:'Sân nhà bé Minh An', area:'Bình Long, Bình Phước', photo:'be', album:['be','am-cung'], message:'Tròn một năm từ ngày con đến nhà mình. Ba mẹ mời cả nhà ghé thổi nến và ăn một bữa thật vui với con!', agenda:[['10:30','Đón khách và chụp ảnh'],['11:00','Nghi thức thôi nôi'],['11:30','Dùng tiệc']]},
 {id:'sinh-nhat', label:'Sinh nhật', type:'baby', colors:['#fff8ed','#52283b','#8b3656','#8e3e60','#f4d8e2'], name:'Khánh Linh', mark:'♥', title:'Tiệc sinh nhật', date:'2027-04-24', time:'17:30', venue:'Tư gia Khánh Linh', area:'Dĩ An, Bình Dương', photo:'be', message:'Thân mời bạn ghé nhà chụp vài tấm hình, cùng cắt bánh và mừng sinh nhật với gia đình Khánh Linh.', agenda:[['17:30','Đón khách'],['18:00','Thổi nến và cắt bánh'],['18:30','Dùng tiệc']]},
 {id:'tan-gia', label:'Tân gia', colors:['#f4f0df','#263b2a','#46613f','#507246','#e1e7d3'], name:'Nhà mới của anh Nam và chị Linh', mark:'NL', title:'Tiệc tân gia', date:'2027-05-09', time:'11:30', venue:'Tư gia anh Nam và chị Linh', area:'Chơn Thành, Bình Phước', photo:'tan-gia', album:['tan-gia','ban-tiec','tai-nha'], message:'Nhà mới đã sẵn sàng, mời bạn ghé chơi, thăm nhà và dùng bữa cơm cùng gia đình mình.', agenda:[['10:30','Đón khách và thăm nhà'],['11:30','Dùng bữa trưa']]},
 {id:'tat-nien', label:'Tất niên công ty', type:'event', name:'Tiệc tất niên An Phúc', mark:'AP', title:'Tiệc cuối năm', date:'2027-01-23', time:'18:00', venue:'Sảnh tiệc Công ty An Phúc', area:'Bến Cát, Bình Dương', photo:'tiec-cong-ty', album:['tiec-cong-ty','san-khau','su-kien'], message:'Thân mời toàn thể anh chị em cùng nhìn lại một năm đã qua, dùng tiệc và chúc mừng những đồng nghiệp có đóng góp nổi bật.', agenda:[['17:30','Đón khách'],['18:00','Khai tiệc và vinh danh'],['19:30','Giao lưu và bốc thăm']]},
 {id:'tan-nien', label:'Tân niên công ty', type:'event', colors:['#fff4df','#561b24','#82333a','#a15d38','#f4dcc0'], name:'Gặp nhau đầu năm', mark:'AP', title:'Tiệc tân niên', date:'2027-02-19', time:'18:00', venue:'Sảnh tiệc Công ty An Phúc', area:'Bến Cát, Bình Dương', photo:'su-kien', message:'Mời anh chị em cùng gặp mặt đầu năm, gửi lời chúc và khởi động một chặng đường mới.', agenda:[['17:30','Đón khách'],['18:00','Chúc Tết và khai tiệc']]},
 {id:'su-kien', label:'Sự kiện & khai trương', type:'event', name:'Lễ ra mắt An Mộc', mark:'AM', title:'Thư mời tham dự', date:'2027-06-05', time:'17:00', venue:'Sảnh sự kiện An Mộc', area:'Đồng Xoài, Bình Phước', photo:'su-kien', album:['su-kien','san-khau'], message:'Ban tổ chức trân trọng kính mời quý khách đến dự lễ ra mắt An Mộc, gặp gỡ đội ngũ và trải nghiệm sản phẩm.', agenda:[['16:30','Đăng ký và đón khách'],['17:00','Giới thiệu sản phẩm'],['18:00','Giao lưu và tiệc nhẹ']]},
 {id:'tot-nghiep', label:'Tốt nghiệp', colors:['#f5f0e4','#1c3046','#223d5b','#566c82','#e6e7e8'], name:'Hoàng Gia Hân', mark:'GH', title:'Lễ tốt nghiệp', date:'2027-06-26', time:'09:00', venue:'Hội trường trường đại học', area:'Thủ Đức, TP.HCM', photo:'tot-nghiep', message:'Mời bạn tới chụp cùng mình một tấm ảnh và chia sẻ niềm vui trong ngày nhận bằng.', agenda:[['08:30','Đón khách'],['09:00','Lễ tốt nghiệp'],['11:00','Chụp ảnh lưu niệm']]},
 {id:'ky-niem', label:'Kỷ niệm', name:'Mười năm bên nhau', mark:'10', title:'Tiệc kỷ niệm ngày cưới', date:'2027-07-17', time:'18:00', venue:'Sân vườn gia đình', area:'Thuận An, Bình Dương', photo:'ban-tiec', album:['ban-tiec','phong-bi'], message:'Mười năm có nhiều điều đáng nhớ. Mời bạn cùng gia đình mình ngồi lại, dùng bữa và kể nhau nghe những chuyện vui.', agenda:[['17:30','Đón khách'],['18:00','Nâng ly và dùng tiệc']]},
 {id:'dam-gio', label:'Đám giỗ', type:'remembrance', name:'Ông Nguyễn Văn Minh', mark:'Tưởng niệm', title:'Kính mời dự lễ giỗ', date:'2027-07-11', time:'10:00', venue:'Tư gia gia đình ông Minh', area:'Phước Long, Bình Phước', message:'Nhân ngày giỗ ông Nguyễn Văn Minh, gia đình kính mời thân bằng quyến thuộc đến thắp nén hương tưởng nhớ và dùng bữa cơm cùng gia đình.', agenda:[['09:30','Đón thân bằng quyến thuộc'],['10:00','Lễ giỗ'],['11:00','Bữa cơm gia đình']]},
 {id:'cao-pho', label:'Ma chay · Cáo phó', type:'remembrance', name:'Ông Trần Văn An', mark:'Tin buồn', title:'Cáo phó', date:'2027-08-08', time:'07:00', venue:'Tư gia tang quyến', area:'Bình Phước', message:'Tang quyến kính báo đến thân bằng quyến thuộc và kính mời đến viếng, tiễn đưa ông Trần Văn An.', agenda:[['07:00','Lễ viếng'],['14:00','Lễ di quan']]}
];

const palettes = {
 wedding:['#fbf5e9','#42191f','#591d28','#965d35','#ede0cb'],
 baby:['#f8fbfd','#233e55','#305773','#406e89','#dceaf4'],
 event:['#faf4e6','#2c2823','#253b37','#835d38','#e8ded0'],
 remembrance:['#f6f3eb','#34332e','#2f302d','#716f63','#e6e2d8']
};
const art = {
 'cuoi': { style:'heirloom', cover:'cuoi-do-v2', album:['cuoi-do-v2','cuoi-di-dao','phong-bi'], mark:'囍' },
 'an-hoi': { style:'letterpress', mark:'囍' },
 'thoi-noi': { style:'storybook', cover:'thoi-noi-vuon-v2', album:['thoi-noi-vuon-v2','am-cung'] },
 'sinh-nhat': { style:'polaroid' },
 'tan-gia': { style:'garden', cover:'nha-moi-v2', album:['nha-moi-v2','ban-tiec','tai-nha'] },
 'tat-nien': { style:'gala', cover:'gala-anh-kim-v2', album:['gala-anh-kim-v2','san-khau','su-kien'] },
 'tan-nien': { style:'festival', cover:'tan-nien-v2', album:['tan-nien-v2','su-kien'] },
 'su-kien': { style:'launch' },
 'tot-nghiep': { style:'ticket' },
 'ky-niem': { style:'letterpress' },
 'dam-gio': { style:'remembrance', cover:'tinh-lang-v2' },
 'cao-pho': { style:'obituary' }
};
const el=id=>document.getElementById(id);
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img=file=>/^(data:image\/|blob:)/.test(file)?file:'./anh/'+file+'.webp';
const detailDate=new Intl.DateTimeFormat('vi-VN',{dateStyle:'full',timeZone:'Asia/Ho_Chi_Minh'});
const requested=samples.find(sample=>sample.id===location.hash.slice(1));
let current={...(requested||samples[0])}, customPhoto='', opened=false, timer=0;
const studio=el('studio'), music=el('music'), sound=el('sound'), select=el('sample');
for(const sample of samples) select.add(new Option(sample.label,sample.id));
select.value=current.id;
function silence(){
 music.pause();
 sound.textContent='♫ Bật nhạc';
 sound.setAttribute('aria-pressed','false');
}
async function toggleMusic(){
 if(!music.paused){silence();return;}
 try{
  await music.play();
  sound.textContent='♫ Tắt nhạc';
  sound.setAttribute('aria-pressed','true');
 }catch{sound.textContent='♫ Thử bật lại';}
}
sound.addEventListener('click',toggleMusic);
function countdown(){
 const area=el('clock');
 if(!area) return;
 const gap=Date.parse(current.date+'T'+current.time+':00+07:00')-Date.now();
 area.hidden=gap<=0;
 if(gap<=0)return;
 const total=Math.floor(gap/60000);
 for(const [key,val] of [['days',Math.floor(total/1440)],['hours',Math.floor(total%1440/60)],['minutes',total%60]]) el(key).textContent=val;
}
function saveCalendar(){
 const start=current.date.replaceAll('-','')+'T'+current.time.replace(':','')+'00';
 const label=value=>value.replace(/[\\,;]/g,char=>'\\'+char).replace(/[\r\n]/g,' ');
 const begin=new Date(current.date+'T'+current.time+':00+07:00').toISOString();
 const stamp=value=>value.replace(/[-:]|\.\d{3}/g,'');
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Thien Gia Food//Thiep mau//VI','BEGIN:VEVENT','UID:tgf-demo-'+current.id+'@thiengiafood.com','DTSTAMP:'+stamp(new Date().toISOString()),'DTSTART:'+stamp(begin),'SUMMARY:'+label(current.title+' '+current.name),'LOCATION:'+label(current.venue+', '+current.area),'END:VEVENT','END:VCALENDAR',''];
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/calendar;charset=utf-8'}));a.download='lich-du-tiec-mau.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
function reveal(scroll=true){
 opened=true;
 el('story').hidden=false;
 el('extra').hidden=true;
 sound.hidden=current.type==='remembrance';
 countdown();
 clearInterval(timer);
 timer=setInterval(countdown,30000);
 if(scroll)el('story').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
function render(){
 const s=current,type=s.type||'wedding',design=art[s.id],photo=design.cover||s.photo;
 const cover=customPhoto||(photo?img(photo):''), date=new Date(s.date+'T12:00:00+07:00');
 const title=esc(s.name)+(s.partner?'<em>&amp; '+esc(s.partner)+'</em>':'');
 const names=[s.name,s.partner].filter(Boolean).join(' và ');
 const message=s.customMessage|| (s.id==='cuoi'
  ? 'Gia đình hai họ trân trọng kính mời bạn đến dự lễ thành hôn và dùng bữa cơm thân mật cùng '+names+'.'
  : s.id==='an-hoi' ? 'Gia đình hai họ kính mời bạn đến dự lễ ăn hỏi và chung vui cùng '+names+'.' : s.message);
 const mark=design.mark||s.mark;
 const archive=s.customAlbum||design.album||s.album||[];
 const guest=s.guest||'Quý khách';
 document.body.className='theme-'+type+' art-'+design.style;
 ['paper','ink','deep','accent','soft'].forEach((key,i)=>document.documentElement.style.setProperty('--'+key,(s.colors||palettes[type])[i]));
 const map='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(s.area);
 studio.innerHTML=`
  <section class="cover ${cover?'':'no-photo'}">
    <div class="cover-photo">${cover?'<img src="'+esc(cover)+'" alt="Ảnh bìa thiệp mẫu">':''}</div>
    <div class="cover-text">
      <div class="cover-heading">
        <p class="seal" aria-hidden="true">${esc(mark)}</p>
        <p class="kicker">${esc(s.title)}</p>
        <h1>${title}</h1>
      </div>
      <div class="cover-meta">
        <time datetime="${s.date}">${s.date.split('-').reverse().join('.')}</time>
        <p class="guest">${type==='remembrance'?'Kính báo thân bằng quyến thuộc':'Kính mời '+esc(guest)}</p>
        <button class="cta" type="button" id="extra">${type==='remembrance'?'Xem thông tin':'Mở thiệp'}</button>
      </div>
    </div>
  </section>
  <div id="story" hidden>
    <section class="section intro">
      <div><p class="kicker">${type==='remembrance'?'Thông tin từ gia đình':'Lời mời'}</p><h2>${type==='remembrance'?'Gia đình kính báo':s.partner?'Ngày vui của hai nhà':'Mong được gặp bạn'}</h2></div>
      <div><p class="message">${esc(message)}</p>
        ${s.hosts?'<div class="hosts">'+s.hosts.map(([role,name])=>'<p><strong>'+esc(role)+'</strong>'+esc(name)+'</p>').join('')+'</div>':''}
      </div>
    </section>
    <section class="section plan">
      <div><p class="kicker">${esc(detailDate.format(date))}</p><h2>${type==='remembrance'?'Thời gian và địa điểm':'Hẹn gặp bạn'}</h2>
        <p style="margin-top:12px"><strong>${esc(s.venue)}</strong><br>${esc(s.area)}</p>
        ${type==='remembrance'?'':'<div class="timer" id="clock" hidden aria-label="Thời gian còn lại"><span><strong id="days"></strong>Ngày</span><span><strong id="hours"></strong>Giờ</span><span><strong id="minutes"></strong>Phút</span></div>'}
        <div class="actions"><a class="cta secondary" href="${map}" target="_blank" rel="noopener noreferrer">Xem khu vực trên bản đồ</a><button class="cta secondary" type="button" id="calendar">Lưu lịch mẫu</button></div>
      </div>
      <div class="schedule">${s.agenda.map(([time,name])=>'<article><time>'+esc(time)+'</time><h3>'+esc(name)+'</h3></article>').join('')}</div>
    </section>
    ${archive.length?`<section class="section"><div class="gallery-head"><p class="kicker">Album</p><h2>Những khung hình</h2></div><div class="album ${archive.length===1?'one':''}">${archive.map((file,i)=>'<button type="button" data-photo="'+img(file)+'" aria-label="Xem ảnh '+(i+1)+'"><img src="'+img(file)+'" alt="" loading="lazy"></button>').join('')}</div></section>`:''}
    ${type==='remembrance'?'':`<section class="section reply"><div><p class="kicker">Dành cho khách mời</p><h2>Bạn đến dự chứ?</h2><p>Đây là phần xác nhận thử để bạn xem cách hoạt động.</p></div>
      <form class="form" id="replyForm"><label>Tên của bạn<input name="guest" maxlength="85" required autocomplete="name"></label>
      <label>Phản hồi<select name="answer"><option>Có, tôi sẽ tham dự</option><option>Rất tiếc, tôi không thể đến</option></select></label>
      <button class="cta" type="submit">Xác nhận thử</button><p id="replyStatus" role="status"></p></form></section>`}
    <footer>${type==='remembrance'?'Gia đình kính báo':s.partner?esc(s.name)+' &amp; '+esc(s.partner):'Trân trọng kính mời'}</footer>
  </div>`;
 el('extra').addEventListener('click',()=>reveal());
 el('calendar').addEventListener('click',saveCalendar);
 const form=el('replyForm');
 if(form)form.addEventListener('submit',e=>{e.preventDefault();el('replyStatus').textContent='Đã ghi nhận trên bản xem thử. Phản hồi chưa được gửi cho người tổ chức.';});
 studio.querySelectorAll('[data-photo]').forEach(button=>button.addEventListener('click',()=>{
  el('lightPhoto').src=button.dataset.photo;
  el('lightbox').showModal();
 }));
 sound.hidden=true;
 if(opened)reveal(false);
}
select.addEventListener('change',()=>{
 silence();
 clearInterval(timer);
 if(customPhoto)URL.revokeObjectURL(customPhoto);
 customPhoto='';
 opened=false;
 current={...samples.find(s=>s.id===select.value)};
 render();
 window.scrollTo(0,0);
});
el('edit').addEventListener('click',()=>{
 el('editName').value=current.name;
 el('editPartner').value=current.partner||'';
 el('editGuest').value=current.guest||'';
 el('editVenue').value=current.venue;
 el('editPhoto').value='';
 el('editor').showModal();
});
el('closeEdit').addEventListener('click',()=>el('editor').close());
el('editForm').addEventListener('submit',e=>{
 e.preventDefault();
 current={...current,name:el('editName').value.trim(),partner:el('editPartner').value.trim(),guest:el('editGuest').value.trim(),venue:el('editVenue').value.trim()};
 const file=el('editPhoto').files[0];
 if(file){
   if(customPhoto)URL.revokeObjectURL(customPhoto);
   customPhoto=URL.createObjectURL(file);
 }
 el('editor').close();
 render();
});
render();
