(() => {
  'use strict';
  const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s);
  const I18N=window.WEDDING_I18N, t=value=>I18N?I18N.t(value):value, locale=()=>(I18N&&I18N.lang==='zh')?'zh-CN':'vi-VN', stop=()=>(I18N&&I18N.lang==='zh')?'。':'.';
  const ART='./assets/lotus-paper.webp';
  const guestView=new URLSearchParams(location.search).get('view')==='invite';
  if(guestView)document.body.classList.add('guest-view');
  const field=(name,label,type='text',wide=false,hint='')=>({name,label,type,wide,hint});
  const typefaces={
    original:{label:'Theo mẫu hiện tại'},
    'great-vibes':{label:'Great Vibes · Thư pháp',family:"'Great Vibes',cursive"},
    'alex-brush':{label:'Alex Brush · Thư pháp mềm',family:"'Alex Brush','Great Vibes',cursive"},
    'dancing-script':{label:'Dancing Script · Mềm mại',family:"'Dancing Script',cursive",query:'Dancing+Script:wght@400;600'},
    cormorant:{label:'Cormorant Garamond · Thanh lịch',family:"'Cormorant Garamond','Songti SC','SimSun',Georgia,serif"},
    lora:{label:'Lora · Cổ điển',family:"'Lora',Georgia,serif",query:'Lora:wght@400;500;600'},
    'noto-serif':{label:'Noto Serif · Trang nhã',family:"'Noto Serif',Georgia,serif",query:'Noto+Serif:wght@400;500;600'},
    'be-vietnam':{label:'Be Vietnam Pro · Gọn gàng',family:"'Be Vietnam Pro','PingFang SC','Microsoft YaHei',Arial,sans-serif"},
    'dm-sans':{label:'DM Sans · Hiện đại',family:"'DM Sans',Arial,sans-serif",query:'DM+Sans:wght@400;500;600'},
  };
  const typeGroups=[['name','Tên cô dâu & chú rể',70],['heading','Tiêu đề',70],['body','Nội dung',90]];
  const typographyFields=typeGroups.flatMap(([key,label,min])=>[
    {...field(key+'Font','Kiểu chữ · '+label,'select'),choices:typefaces,defaultValue:'original'},
    {...field(key+'Size','Cỡ chữ · '+label,'range'),min,max:140,step:5,defaultValue:'100'},
  ]);
  const groups=[
    {title:'Kiểu chữ & cỡ chữ',typography:true,fields:typographyFields},
    {title:'01 / Hai chúng mình',fields:[field('groom','Họ tên chú rể'),field('bride','Họ tên cô dâu'),field('groomShort','Tên gọi chú rể','text',false,'Để trống để tự lấy tên cuối.'),field('brideShort','Tên gọi cô dâu','text',false,'Để trống để tự lấy tên cuối.'),field('groomZh','Tên tiếng Trung · Chú rể','text',false,'Hiển thị khi khách chọn tiếng Trung.'),field('brideZh','Tên tiếng Trung · Cô dâu'),field('groomShortZh','Tên gọi tiếng Trung · Chú rể'),field('brideShortZh','Tên gọi tiếng Trung · Cô dâu'),field('guest','Tên khách được mời','text',true,'Ví dụ: Anh Tuấn và gia đình. Để trống sẽ là Quý khách.'),field('date','Ngày cưới chính','date'),field('time','Giờ bắt đầu chung','time',false,'Giờ Việt Nam. Có thể điền riêng ở hai nhà.'),field('lunarDate','Ngày âm lịch','text',true,'Tự điền nếu muốn hiển thị, ví dụ: 08/10 âm lịch.'),field('message','Lời mời trên ảnh bìa','textarea',true),field('messageEn','Lời mời tiếng Anh','textarea',true,'Có thể để trống để dùng lời mời tiếng Anh có sẵn.')]},
    ...['groom','bride'].map((side,i)=>({title:`0${i+2} / ${side==='groom'?'Nhà trai · Lễ Thành Hôn':'Nhà gái · Lễ Vu Quy'}`,fields:[field(side+'Date','Ngày tổ chức lễ','date'),field(side+'Time','Giờ tổ chức lễ','time'),field(side+'Venue','Tên địa điểm','text',true),field(side+'Address','Địa chỉ cụ thể','text',true),field(side+'Map','Link Google Maps','url',true,'Có thể để trống; nút chỉ đường sẽ tìm theo địa chỉ.'),field(side+'Father','Họ tên bố'),field(side+'Mother','Họ tên mẹ'),field(side+'Parents','Ghi chú gia đình','textarea',true),field(side+'Residence','Địa chỉ gia đình','text',true),field(side+'PartyDate','Ngày đãi tiệc','date',false,'Nếu đãi tiệc khác ngày làm lễ.'),field(side+'PartyTime','Giờ đãi tiệc','time'),field(side+'PartyLunarDate','Ngày âm lịch của bữa cơm','text',true),field(side+'PartyVenue','Địa điểm bữa cơm thân mật','text',true,'Bổ sung nếu cần hiển thị riêng.'),field(side+'PartyAddress','Địa chỉ bữa cơm thân mật','text',true,'Để trống khi chưa có địa điểm xác nhận; lịch sẽ không dùng nhầm địa chỉ hôn lễ.')]})),
    {title:'04 / Ảnh bìa & chân dung',fields:[field('heroPhoto','Ảnh bìa','url',true,'Dán link HTTPS hoặc đường dẫn ./assets/photos/anh-bia.jpg sau khi đưa ảnh lên GitHub.'),field('bridePhoto','Chân dung cô dâu','url',true),field('groomPhoto','Chân dung chú rể','url',true)]},
    {title:'05 / Album ảnh cưới',fields:Array.from({length:9},(_,i)=>field('photo'+i,'Ảnh cưới thứ '+(i+1),'url',true))},
    {title:'06 / Câu chuyện tình yêu',fields:Array.from({length:3},(_,i)=>[field(`story${i}Date`,`Mốc ${i+1} · ngày / nhãn`),field(`story${i}Title`,`Mốc ${i+1} · tiêu đề`),field(`story${i}Text`,`Mốc ${i+1} · câu chuyện`,'textarea',true),field(`story${i}TextEn`,`Mốc ${i+1} · tiếng Anh`,'textarea',true),field(`story${i}TitleZh`,`Mốc ${i+1} · tiêu đề tiếng Trung`),field(`story${i}TextZh`,`Mốc ${i+1} · câu chuyện tiếng Trung`,'textarea',true)]).flat()},
    {title:'07 / Phong bì yêu thương',fields:['bride','groom'].flatMap(side=>[field(side+'QR',`Ảnh QR ${side==='bride'?'cô dâu':'chú rể'}`,'url',true,'Để trống để hiện nút gửi lời chúc.'),field(side+'Bank','Ngân hàng'),field(side+'Account','Số tài khoản'),field(side+'AccountName','Tên chủ tài khoản','text',true)])},
  ];
  const fields=groups.flatMap(g=>g.fields), defaults=Object.fromEntries(fields.map(f=>[f.name,f.defaultValue||'']));
  const limits=name=>name==='message'||name==='messageEn'||/Text(?:En)?$|Parents$/.test(name)?1200:/Photo$|^photo\d$|QR$|Map$/.test(name)?2000:/Address$/.test(name)?300:120;
  const normalDate=value=>{
    if(!/^\d{4}-\d{2}-\d{2}$/.test(value))return '';
    const [y,m,d]=value.split('-').map(Number),check=new Date(Date.UTC(y,m-1,d));
    return y>=1900&&y<=2199&&check.getUTCFullYear()===y&&check.getUTCMonth()===m-1&&check.getUTCDate()===d?value:'';
  };
  function validFieldUrl(f,value){
    try{
      if(!f.name.endsWith('Map')&&/^(?:\.\/)?assets\//.test(value)){
        const base=new URL('./assets/',location.href),candidate=new URL(value,location.href);
        return candidate.origin===base.origin&&candidate.pathname.startsWith(base.pathname);
      }
      return new URL(value).protocol==='https:';
    }catch{return false;}
  }
  function normalize(raw){
    const clean={...defaults};if(!raw||typeof raw!=='object'||Array.isArray(raw))return clean;
    for(const f of fields){if(typeof raw[f.name]!=='string')continue;let value=raw[f.name].trim().slice(0,limits(f.name));
      if(f.type==='select'&&!Object.hasOwn(f.choices,value))value=f.defaultValue;
      if(f.type==='range')value=value!==''&&Number.isFinite(Number(value))?String(Math.max(f.min,Math.min(f.max,Math.round(Number(value)/f.step)*f.step))):f.defaultValue;
      if(f.type==='url'&&value&&!validFieldUrl(f,value))value='';
      if(f.type==='date'&&value)value=normalDate(value);
      if(f.type==='time'&&value&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(value))value='';
      clean[f.name]=value;
    }return clean;
  }
  const siteDefaults=normalize(window.WEDDING_CONFIG);
  const revision=Array.from(JSON.stringify(siteDefaults)).reduce((hash,char)=>Math.imul(hash^char.codePointAt(0),16777619)>>>0,2166136261).toString(16);
  const STORAGE='la-thu-github-v1:'+location.pathname.replace(/index\.html$/,'')+':'+revision;
  const wishesApi=window.WEDDING_RSVP;
  let data={...siteDefaults},toastTimer,opened=false,busy=false,guestId='',pendingSubmission=null;
  function toast(message){
    const element=$('#toast'),parent=document.querySelector('dialog[open]')||document.body;
    if(element.parentElement!==parent)parent.appendChild(element);
    element.textContent=message;element.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>element.classList.remove('visible'),4300);
  }
  function readShared(){
    const value=new URLSearchParams(location.hash.slice(1)).get('i');if(!value)return null;
    try{if(value.length>65000)throw Error();const b64=value.replace(/-/g,'+').replace(/_/g,'/');const bytes=Uint8Array.from(atob(b64+'='.repeat((4-b64.length%4)%4)),c=>c.charCodeAt(0));return normalize(JSON.parse(new TextDecoder().decode(bytes)));}
    catch{toast('Đường dẫn chưa hợp lệ. Đang hiển thị bản mẫu để bạn xem.');return {...siteDefaults};}
  }
  const shared=readShared();
  if(shared){
    data=shared;
    const legacyPhotos=['anh-3','anh-6','vay-trang-hop-nhan-7508','nen-do-ben-nhau-7842','anh-1'];
    if(!shared.photo5&&!shared.photo6&&!shared.photo7&&!shared.photo8&&
       legacyPhotos.every((name,i)=>shared['photo'+i]==='assets/photos/'+name+'.jpg')){
      for(let i=0;i<9;i++) data['photo'+i]=siteDefaults['photo'+i];
    }
  }
  else if(!guestView){try{
    const current=localStorage.getItem(STORAGE);
    if(current)data=normalize(JSON.parse(current));
  }catch{}}
  function textAll(selector,value){all(selector).forEach(el=>el.textContent=value);}
  const lastName=name=>name.trim().split(/\s+/).filter(Boolean).slice(-1)[0]||'';
  const zhField=key=>(I18N&&I18N.lang==='zh'&&data[key])||'';
  const groomName=()=>zhField('groomZh')||data.groom||t('Tên chú rể');
  const brideName=()=>zhField('brideZh')||data.bride||t('Tên cô dâu');
  const groomShort=()=>zhField('groomShortZh')||data.groomShort||lastName(data.groom)||t('Chú rể');
  const brideShort=()=>zhField('brideShortZh')||data.brideShort||lastName(data.bride)||t('Cô dâu');
  const couple=()=>(data.groom||data.groomZh)&&(data.bride||data.brideZh)?`${groomName()} & ${brideName()}`:t('Hai chúng mình');
  const mainDate=()=>data.date||data.groomDate||data.brideDate;
  const localDate=date=>date?new Date(`${date}T12:00:00+07:00`):null;
  const formatDate=(date,full=false)=>date?new Intl.DateTimeFormat(locale(),full?{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Ho_Chi_Minh'}:{day:'2-digit',month:'2-digit',year:'numeric',timeZone:'Asia/Ho_Chi_Minh'}).format(localDate(date)):'';
  function eventOf(side,party=false){return {date:party?data[side+'PartyDate']:data[side+'Date']||mainDate(),time:party?data[side+'PartyTime']:data[side+'Time']||data.time,venue:party?data[side+'PartyVenue']:data[side+'Venue'],address:party?data[side+'PartyAddress']:data[side+'Address'],map:party?'':data[side+'Map']};}
  function renderMap(side, event) {
    const link = $('#' + side + '-map');
    const place = event.venue.replace(/^sân (?=nhà thờ)/iu, '');
    const address = [place, event.address].filter(Boolean).join(', ').replace(/\.$/, '');
    const destination = address ? address + ', Việt Nam' : '';
    const route = new URL('https://www.google.com/maps/dir/');
    route.searchParams.set('api', '1');
    route.searchParams.set('destination', destination);
    const href = event.map || (destination && route.href);
    if (href) link.href = href;
    else link.removeAttribute('href');
    link.setAttribute('aria-disabled', String(!href));
  }
  // Keep the quote when it completes a pair, also after a photo fails to load.
  function syncGallery(){
    const visible=all('#gallery .album-photo:not([hidden])').length;
    $('#gallery .gallery-quote').hidden=visible%2===0;
    $('#gallery').hidden=guestView&&visible===0;
    $('#album-start').hidden=visible<2;
  }
  function imageSlot(slot,url){
    const album=slot.classList.contains('album-photo');
    if(album)slot.hidden=!url;
    const img=slot.querySelector(':scope > img');
    if(!url){img.hidden=true;img.removeAttribute('src');slot.classList.remove('has-image');return;}
    if(img.getAttribute('src')===url)return;
    // Keep a layout box so native lazy loading can start as the photo approaches.
    img.hidden=false;img.style.opacity='0';slot.classList.remove('has-image');
    img.onload=()=>{img.style.removeProperty('opacity');slot.classList.add('has-image');};img.onerror=()=>{img.hidden=true;img.style.removeProperty('opacity');slot.classList.remove('has-image');img.removeAttribute('src');if(album){slot.hidden=true;syncGallery();}};img.src=url;
  }
  function render(){
    applyTypography(data);
    textAll('[data-groom]',groomName());textAll('[data-bride]',brideName());textAll('[data-groom-short]',groomShort());textAll('[data-bride-short]',brideShort());textAll('[data-couple]',couple());textAll('[data-guest]',data.guest||t('Quý khách'));
    const monogram=(data.groom||data.groomZh)&&(data.bride||data.brideZh)?groomShort().slice(0,1).toUpperCase()+'&'+brideShort().slice(0,1).toUpperCase():'♡';textAll('[data-monogram]',monogram);
    document.title=(data.groom||data.groomZh)&&(data.bride||data.brideZh)?`${couple()} · ${t('Thiệp cưới')}`:t('Ngày chung đôi · Thiệp cưới');
    const date=mainDate(),parts=date?date.split('-'):null;
    textAll('[data-date-compact]',parts?`${parts[2]} · ${parts[1]} · ${parts[0]}`:'TOGETHER, FOREVER');
    textAll('[data-date-long]',date?`${formatDate(date)}${data.lunarDate?' · '+t(data.lunarDate):''}`:t('NGÀY CHÚNG MÌNH CHUNG ĐÔI'));
    textAll('[data-date-readable]',date?formatDate(date):t('Ngày sẽ được cập nhật'));
    const meal=eventOf('groom',true),otherMeal=eventOf('bride',true),coverMeal=$('#cover-party-note');
    coverMeal.hidden=!meal.date||!meal.time||meal.date!==otherMeal.date||meal.time!==otherMeal.time;
    coverMeal.textContent=coverMeal.hidden?'':t('Bữa cơm thân mật')+' · '+meal.time+' · '+formatDate(meal.date);
    $('#hero-year').textContent=parts?' · '+parts[0]:'';
    $('#hero-quote').textContent=data.message||t('Mời bạn cùng hiện diện, cùng sẻ chia niềm vui\ntrong ngày chúng mình viết tiếp một câu chuyện chung.');
    $('#hero-quote-en').textContent=data.messageEn||'We would love to have you with us\nas we begin this beautiful new chapter.';
    const hero=$('#hero-photo');hero.onload=()=>{};hero.onerror=()=>{if(hero.getAttribute('src')!==ART){hero.src=ART;hero.alt=t('Nền giấy kem với hoa sen và họa tiết vàng');$('#hero-demo').hidden=false;}};
    hero.src=data.heroPhoto||ART;hero.alt=data.heroPhoto?t('Ảnh bìa cưới của hai chúng mình'):t('Nền giấy kem với hoa sen và họa tiết vàng');$('#hero-demo').hidden=!!data.heroPhoto;
    const closing=$('#closing-photo');closing.onerror=()=>{if(closing.getAttribute('src')!==ART)closing.src=ART;};closing.src=data.heroPhoto||ART;closing.alt=data.heroPhoto?t('Khoảnh khắc của hai chúng mình'):t('Nền hoa sen và họa tiết vàng');
    $('#ticket-code').textContent=parts?`INV-${parts[2]}${parts[1]}${parts[0].slice(2)} · OUR WEDDING`:'INVITATION · OUR WEDDING';
    const times=[eventOf('bride').time,eventOf('groom').time].filter(Boolean);$('#ticket-time').textContent=[...new Set(times)].join(' & ')||t('Hẹn bạn trong ngày vui');
    $('#main-date-description').textContent=date?`${formatDate(date,true)}${data.lunarDate?' · '+t(data.lunarDate):''}`:t('Ngày cưới của hai chúng mình sẽ được cập nhật tại đây.');
    $('#main-date-en').textContent=date?new Intl.DateTimeFormat('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Ho_Chi_Minh'}).format(localDate(date)):'We can’t wait to share this day with you.';
    for(const side of ['groom','bride']){
      const event=eventOf(side),party=eventOf(side,true),isGroom=side==='groom',type=t(isGroom?'Lễ Thành Hôn':'Lễ Vu Quy');
      $(`#${side}-date-description`).textContent=event.date||event.time?`${type}${event.time?' '+t('lúc')+' '+event.time:''}${event.date?' · '+formatDate(event.date):''}${stop()}`:`${type} · ${t(isGroom?'hẹn bạn tại nhà trai':'hẹn bạn tại nhà gái')}${stop()}`;
      $(`#${side}-event-date`).textContent=event.date?`${event.time?event.time+' · ':''}${formatDate(event.date,true)}${data.lunarDate&&event.date===date?'\n'+t(data.lunarDate):''}`:event.time?`${event.time} · ${t('Ngày tổ chức sẽ được cập nhật')}`:t('Ngày giờ sẽ được cập nhật');
      $(`#${side}-venue`).textContent=event.venue||t(isGroom?'Tại nhà trai':'Tại nhà gái');$(`#${side}-address`).textContent=event.address||t('Địa chỉ sẽ được cập nhật.');
      const parents=[data[side+'Father']?t('Bố')+': '+data[side+'Father']:'',data[side+'Mother']?t('Mẹ')+': '+data[side+'Mother']:'',data[side+'Parents'],data[side+'Residence']?t('Địa chỉ gia đình')+': '+data[side+'Residence']:''].filter(Boolean).join('\n');
      $(`#${side}-family-block`).hidden=!parents;$(`#${side}-parents`).textContent=parents;
      renderMap(side, event);
      $(`#${side}-party`).hidden=!party.date&&!party.time;$(`#${side}-party`).textContent=[t(isGroom?'Bữa cơm thân mật nhà trai':'Bữa cơm thân mật nhà gái'),[party.time,party.date?formatDate(party.date,true):''].filter(Boolean).join(' · '),data[side+'PartyLunarDate']?t(data[side+'PartyLunarDate']):'',[party.venue,party.address].filter(Boolean).join(', ')].filter(Boolean).join('\n');
      $(`[data-gift="${side}"]`).textContent=data[side+'QR']?t('Xem mã QR'):t('Gửi lời chúc');
    }
    const storyDefaults=[['THE BEGINNING','Một lần gặp gỡ','Có những cuộc gặp rất nhẹ, lại trở thành khởi đầu cho một điều thật đẹp.'],['LITTLE THINGS','Những ngày có nhau','Từ những quan tâm bình dị, mình dần trở thành một phần trong cuộc sống của nhau.'],['THE PROMISE','Lời hẹn chung đôi','Chọn nắm tay nhau, cùng viết tiếp câu chuyện bằng yêu thương và sự đồng hành.']];
    for(let i=0;i<3;i++){
      $('#story'+i+'-date').textContent=data[`story${i}Date`]||t(storyDefaults[i][0]);
      $('#story'+i+'-title').textContent=zhField(`story${i}TitleZh`)||data[`story${i}Title`]||t(storyDefaults[i][1]);
      $('#story'+i+'-text').textContent=zhField(`story${i}TextZh`)||data[`story${i}Text`]||t(storyDefaults[i][2]);
    }
    const storyEnglish=['A simple hello. The beginning of something beautiful.','Love grew in the little things we shared.','One promise, and a lifetime to keep choosing each other.'];
    for(let i=0;i<3;i++)$('#story'+i+'-en').textContent=data[`story${i}TextEn`]||storyEnglish[i];
    all('.photo-slot').forEach(slot=>imageSlot(slot,data[slot.dataset.image]));
    syncGallery();
    renderCalendar();updateCountdown();
    if(!$('#rsvp-name').value&&data.guest)$('#rsvp-name').value=data.guest;
    updateQuickName();
  }
  function renderCalendar(){
    let date=mainDate(),parts;
    if(date)parts=date.split('-').map(Number);
    else{const current=Object.fromEntries(new Intl.DateTimeFormat('en',{timeZone:'Asia/Ho_Chi_Minh',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(p=>[p.type,p.value]));parts=[+current.year,+current.month,+current.day];}
    const [year,month,day]=parts,first=(new Date(Date.UTC(year,month-1,1)).getUTCDay()+6)%7,days=new Date(Date.UTC(year,month,0)).getUTCDate();
    $('#calendar-month-number').textContent=String(month).padStart(2,'0');$('#calendar-month-name').textContent=new Intl.DateTimeFormat((I18N&&I18N.lang==='zh')?'zh-CN':'en',{month:'long',timeZone:'UTC'}).format(new Date(Date.UTC(year,month-1,1))).toUpperCase();$('#calendar-year').textContent=year;
    const body=$('#calendar-days');body.replaceChildren();
    for(let n=0;n<Math.ceil((first+days)/7)*7;n+=7){const row=document.createElement('tr');for(let k=0;k<7;k++){const cell=document.createElement('td'),number=n+k-first+1;if(k>=5)cell.classList.add('weekend');if(number>=1&&number<=days){const span=document.createElement('span');span.className='day-number';span.textContent=number;cell.append(span);if(date&&number===day){cell.classList.add('wedding-day');cell.setAttribute('aria-label',`${t('Ngày cưới')}, ${formatDate(date)}`);const heart=document.createElement('span');heart.textContent='♡';heart.className='day-heart';heart.setAttribute('aria-hidden','true');cell.append(heart);}}row.append(cell);}body.append(row);}
    $('#calendar-note').textContent=date?`♡ ${formatDate(date)}${data.lunarDate?' · '+t(data.lunarDate):''} ${t('— ngày chúng mình chung đôi')}`:t('Lịch tháng hiện tại · thêm ngày cưới để đánh dấu trên lịch.');
  }
  function updateCountdown(){
    const date=mainDate(),time=data.time||data.brideTime||data.groomTime||'00:00',start=date?new Date(`${date}T${time}:00+07:00`).getTime():null;
    const seconds=start!==null?Math.max(0,Math.floor((start-Date.now())/1000)):null;
    const values=seconds===null?['—','—','—','—']:[Math.floor(seconds/86400),Math.floor(seconds/3600)%24,Math.floor(seconds/60)%60,seconds%60].map(n=>String(n).padStart(2,'0'));
    ['days','hours','minutes','seconds'].forEach((key,i)=>{$('#count-'+key).textContent=values[i];});$('#countdown-label').textContent=seconds===0?t('NGÀY HẠNH PHÚC ĐÃ ĐẾN'):t('CHỜ ĐẾN NGÀY CHUNG ĐÔI');
  }
  const editor=$('#editor'),editorForm=$('#editor-form');
  for(let i=0;i<groups.length;i++){
    const group=groups[i],details=document.createElement('details');details.className='editor-group'+(group.typography?' editor-group--typography':'');details.open=i===0;
    const summary=document.createElement('summary');summary.textContent=group.title;details.append(summary);const grid=document.createElement('div');grid.className='fields-grid';
    if(group.typography){const hint=document.createElement('p');hint.className='typography-hint';hint.textContent='Chọn phông và kéo thanh cỡ chữ cho từng phần. Mẫu bên dưới thay đổi ngay để bạn xem trước.';details.append(hint);}
    for(const f of group.fields){const label=document.createElement('label');label.className='editor-field'+(f.wide?' wide':'');label.append(document.createTextNode(f.label));
      const input=document.createElement(f.type==='textarea'?'textarea':f.type==='select'?'select':'input');input.name=f.name;input.id='edit-'+f.name;
      label.htmlFor=input.id;
      if(f.type==='select'){for(const [value,choice] of Object.entries(f.choices)){const option=document.createElement('option');option.value=value;option.textContent=choice.label;input.append(option);}}
      else if(f.type==='range'){input.type='range';input.min=f.min;input.max=f.max;input.step=f.step;input.value=f.defaultValue;const output=document.createElement('output');output.htmlFor=input.id;output.id=input.id+'-value';output.className='type-size-value';output.value=f.defaultValue+'%';label.append(output);input.setAttribute('aria-describedby',output.id);}
      else if(f.type!=='textarea')input.type=f.type;else input.rows=3;
      if(f.type==='url'&&!f.name.endsWith('Map')){input.type='text';input.inputMode='url';input.spellcheck=false;}
      if(f.type!=='select'&&f.type!=='range')input.maxLength=limits(f.name);if(f.type==='url')input.placeholder=f.name.endsWith('Map')?'https://…':'./assets/photos/ten-anh.jpg hoặc https://…';else if(f.type==='date'){input.min='1900-01-01';input.max='2199-12-31';}
      if(f.type==='text')input.autocomplete='off';label.append(input);if(f.hint){const small=document.createElement('small');small.textContent=f.hint;label.append(small);}grid.append(label);
    }details.append(grid);$('#editor-fields').append(details);
    if(group.typography){const preview=document.createElement('div');preview.className='typography-preview';preview.setAttribute('aria-label','Xem trước kiểu chữ trên thiệp');preview.innerHTML='<span class="typography-preview-label">XEM TRƯỚC TRÊN THIỆP</span><p class="typography-preview-names" id="type-preview-names"></p><p class="typography-preview-heading">Trân trọng kính mời</p><p class="typography-preview-body">Cùng chúng mình viết tiếp câu chuyện yêu thương.<br>Hẹn gặp bạn trong ngày chung đôi.</p>';details.append(preview);const reset=document.createElement('button');reset.type='button';reset.className='typography-reset';reset.id='reset-typography';reset.textContent='Đặt lại kiểu chữ theo mẫu';details.append(reset);}
  }
  const heroHeading = $('.hero-card h1');
  const heroNames = [...heroHeading.querySelectorAll('span')];
  let fitFrame = 0;

  function fitHeroNames() {
    fitFrame = 0;
    // Measure both names in the selected font and keep them at one shared size.
    heroHeading.style.removeProperty('--fitted-name-size');
    const available = heroHeading.clientWidth;
    if (available <= 2) return;
    const measure = () => Math.max(...heroNames.map(name => name.getBoundingClientRect().width));
    let widest = measure();
    let size = parseFloat(getComputedStyle(heroHeading).fontSize);
    while (widest > available - 2 && size > 1) {
      size = Math.max(1, Math.floor(size * (available - 2) / widest));
      heroHeading.style.setProperty('--fitted-name-size', size + 'px');
      widest = measure();
    }
  }

  function scheduleNameFit() {
    if (!fitFrame) fitFrame = requestAnimationFrame(fitHeroNames);
  }

  // Opening the invitation can add a scrollbar without resizing the window.
  if (window.ResizeObserver) {
    let lastWidth;
    new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      if (width !== lastWidth) scheduleNameFit();
      lastWidth = width;
    }).observe(heroHeading);
  }
  window.addEventListener('resize', scheduleNameFit);
  if(document.fonts){document.fonts.ready.then(scheduleNameFit);document.fonts.addEventListener('loadingdone', scheduleNameFit);}

  function applyTypography(values){
    const root=document.documentElement;
    for(const [key] of typeGroups){const face=typefaces[values[key+'Font']]||typefaces.original;
      if(face.family)root.style.setProperty('--type-'+key+'-font',face.family);else root.style.removeProperty('--type-'+key+'-font');
      root.style.setProperty('--type-'+key+'-scale',String(Number(values[key+'Size']||100)/100));
      if(face.query&&!document.getElementById('typeface-'+values[key+'Font'])){const link=document.createElement('link');link.id='typeface-'+values[key+'Font'];link.rel='stylesheet';link.href='https://fonts.googleapis.com/css2?family='+face.query+'&display=swap';document.head.append(link);}
    }
    scheduleNameFit();
    document.body.classList.toggle('typography-custom',typographyFields.some(f=>values[f.name]!==defaults[f.name]));
  }
  function previewTypography(){
    const values=normalize(Object.fromEntries(new FormData(editorForm)));applyTypography(values);
    $('#invitation-link-field').hidden=true;
    for(const [key] of typeGroups){const input=editorForm.elements[key+'Size'];$('#edit-'+key+'Size-value').value=input.value+'%';input.setAttribute('aria-valuetext',input.value+' phần trăm');}
    const names=['groom','bride'].map((side,i)=>values[side+'Short']||lastName(values[side])||(i?'Cô dâu':'Chú rể'));$('#type-preview-names').textContent=names.join(' & ');
  }
  editorForm.addEventListener('input',previewTypography);
  editorForm.addEventListener('change',previewTypography);
  editor.addEventListener('close',()=>applyTypography(data));
  $('#reset-typography').addEventListener('click',()=>{for(const f of typographyFields)editorForm.elements[f.name].value=defaults[f.name];previewTypography();});
  function openEditor(focusName){for(const f of fields)editorForm.elements[f.name].value=data[f.name];previewTypography();$('#editor-error').hidden=true;editor.showModal();
    if(focusName&&editorForm.elements[focusName]){const input=editorForm.elements[focusName];input.closest('details').open=true;input.scrollIntoView({block:'center'});input.focus({preventScroll:true});}}
  all('[data-edit]').forEach(button=>button.addEventListener('click',()=>openEditor()));
  all('[data-close]').forEach(button=>button.addEventListener('click',()=>$('#'+button.dataset.close).close()));
  all('dialog').forEach(dialog=>dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}));
  function saveEditor(){
    if(!editorForm.reportValidity())return false;const values=Object.fromEntries(new FormData(editorForm));
    for(const f of fields.filter(f=>f.type==='url')){const value=values[f.name].trim();if(value){if(!validFieldUrl(f,value)){$('#editor-error').textContent='Ảnh cần link HTTPS hoặc đường dẫn ./assets/photos/ten-anh.jpg; bản đồ cần link HTTPS.';$('#editor-error').hidden=false;const input=editorForm.elements[f.name];input.closest('details').open=true;input.focus();return false;}}}
    data=normalize(values);try{localStorage.setItem(STORAGE,JSON.stringify(data));}catch{toast('Trình duyệt chưa lưu được. Bạn sao chép đường dẫn để giữ lại thông tin nhé.');}
    if(new URLSearchParams(location.hash.slice(1)).has('i'))history.replaceState(null,'',location.pathname+location.search);
    $('#editor-error').hidden=true;render();return true;
  }
  editorForm.addEventListener('submit',event=>{event.preventDefault();if(saveEditor()){editor.close();toast('Đã cập nhật thiệp của hai bạn ♡');}});
  $('#copy-invitation').addEventListener('click',async()=>{
    if(!saveEditor())return;const bytes=new TextEncoder().encode(JSON.stringify(data));let raw='';for(const b of bytes)raw+=String.fromCharCode(b);const encoded=btoa(raw).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
    const url=new URL(location.href);url.search='?view=invite'+((I18N&&I18N.lang==='zh')?'&lang=zh':'');url.hash='i='+encoded;
    $('#invitation-link').value=url.href;$('#invitation-link-field').hidden=false;
    try{await navigator.clipboard.writeText(url.href);toast('Đã sao chép đường dẫn chứa thông tin thiệp.');}
    catch{const area=document.createElement('textarea');area.value=url.href;area.style.cssText='position:fixed;top:0;left:0;opacity:0';editor.append(area);area.select();let copied=false;try{copied=document.execCommand('copy');}catch{}area.remove();toast(copied?'Đã sao chép đường dẫn chứa thông tin thiệp.':'Chưa sao chép được. Bạn thử cho phép quyền bộ nhớ tạm nhé.');}
  });
  $('#export-config').addEventListener('click',()=>{
    if(!saveEditor())return;
    const content='// Cấu hình hiển thị chung — tải tệp này lên thư mục gốc của GitHub.\nwindow.WEDDING_CONFIG = '+JSON.stringify(data,null,2)+';\n';
    const url=URL.createObjectURL(new Blob([content],{type:'application/javascript;charset=utf-8'}));
    const link=document.createElement('a');link.href=url;link.download='cau-hinh-thiep.js';editor.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),2000);toast('Đã tải cấu hình. Đưa tệp cau-hinh-thiep.js lên GitHub để cập nhật cho mọi khách nhé.');
  });
  let restoreArmed=false,restoreTimer;
  $('#restore-template').addEventListener('click',()=>{
    const button=$('#restore-template');
    if(!restoreArmed){restoreArmed=true;button.textContent='Bấm lần nữa để bỏ chỉnh sửa trên trình duyệt';clearTimeout(restoreTimer);restoreTimer=setTimeout(()=>{restoreArmed=false;button.textContent='Khôi phục cấu hình từ GitHub';},5000);return;}
    clearTimeout(restoreTimer);restoreArmed=false;button.textContent='Khôi phục cấu hình từ GitHub';data={...siteDefaults};try{localStorage.removeItem(STORAGE);}catch{}history.replaceState(null,'',location.pathname+location.search);render();for(const f of fields)editorForm.elements[f.name].value=siteDefaults[f.name];previewTypography();toast('Đã khôi phục nội dung đang lưu trên GitHub. Sổ lời chúc vẫn được giữ nguyên.');
  });
  // One control runs both the invitation and its soundtrack.
  const music=$('#wedding-audio'),musicStatus=$('#music-status');
  let musicAttempt=0, musicStatusKey='Nhạc sẽ tự phát khi bạn chạm mở thiệp.';
  function updateAudio(){
    const on=!music.paused&&!music.ended&&!music.error;
    $('#record').classList.toggle('is-playing',on);
    $('.equalizer').classList.toggle('is-playing',on);
    musicStatus.textContent=t(musicStatusKey);
  }
  function setMusicStatus(key){musicStatusKey=key;updateAudio();}
  function pauseAudio(){
    musicAttempt++;
    music.pause();
    setMusicStatus('Đã tạm dừng. Chạm đĩa nhạc để chạy tiếp.');
  }
  function playAudio(){
    if(!music.paused&&!music.error)return;
    const attempt=++musicAttempt;
    if(music.error)music.load();
    setMusicStatus('Đang mở Ngày về anh cưới em…');
    const failed=()=>{
      if(attempt===musicAttempt)setMusicStatus('Nhạc chưa phát được. Chạm đĩa nhạc để thử lại.');
    };
    try{music.play()?.catch(failed);}catch{failed();}
  }
  music.volume=.3;
  music.addEventListener('playing',()=>setMusicStatus('Đang nghe Ngày về anh cưới em ♡'));
  music.addEventListener('pause',updateAudio);
  music.addEventListener('error',()=>setMusicStatus('Nhạc chưa phát được. Chạm đĩa nhạc để thử lại.'));
  // Use the browser's own continuous scroll surface. Never capture a finger,
  // intercept a wheel, or round an automatic scroll to a section boundary.
  const book=$('#museum'), disc=$('#page-auto');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function createReader(root,canRun,pixelsPerSecond,onEnd){
    const main=root===document.scrollingElement;
    const surface=main?window:root;
    let frame=0,waiting=0,backup=0,last=0,lastFrame=0,y=0,speed=0,manual=false,held=false;
    function stop(){
      cancelAnimationFrame(frame);
      clearTimeout(waiting);
      clearTimeout(backup);
      frame=waiting=backup=last=speed=0;
      manual=false;
    }
    function update(time){
      if(!canRun()||held||document.hidden){stop();return false;}
      const top=root.scrollTop;
      const limit=root.scrollHeight-root.clientHeight;
      if(limit-top<=1){
        root.scrollTop=limit;
        stop();
        onEnd();
        return false;
      }
      // Accumulate fractional pixels even on displays that round scrollTop.
      // If the browser moved independently, continue at the new position.
      if(!last||Math.abs(top-y)>1.25)y=top;
      const dt=last?Math.min(.1,Math.max(0,(time-last)/1000)):0;
      last=time;
      speed=Math.min(1,speed+dt*2);
      y=Math.min(limit,y+pixelsPerSecond()*dt*speed);
      if(dt)root.scrollTop=y;
      return true;
    }
    function tick(){
      frame=0;
      lastFrame=performance.now();
      if(update(lastFrame))frame=requestAnimationFrame(tick);
    }
    // In a throttled WebView even a visible page can receive very few frames.
    // Keep one outstanding frame and step by elapsed time only while it is late.
    function checkFrames(){
      const now=performance.now();
      const late=now-lastFrame>65;
      if(late&&!update(now))return;
      backup=setTimeout(checkFrames,late?16:Math.max(16,70-(now-lastFrame)));
    }
    function start(){
      stop();
      if(!canRun()||held||document.hidden)return;
      last=lastFrame=performance.now();
      y=root.scrollTop;
      frame=requestAnimationFrame(tick);
      backup=setTimeout(checkFrames,84);
    }
    function coast(){
      stop();
      if(held||!canRun()||document.hidden)return;
      manual=true;
      // Wait only for a manual gesture to finish, including iOS momentum.
      waiting=setTimeout(start,210);
    }
    const passive={passive:true};
    const relevant=e=>!main||(!e.target.closest?.('dialog,#page-auto,#open-invitation'));
    function hold(e){
      if(!relevant(e))return;
      held=true;stop();
    }
    function release(){
      if(!held)return;
      held=false;coast();
    }
    // A browser may cancel a pointer as soon as native touch scrolling begins.
    // Follow touchend instead so a held finger always has control.
    surface.addEventListener('touchstart',hold,passive);
    window.addEventListener('touchend',e=>{if(!e.touches.length)release();},passive);
    window.addEventListener('touchcancel',release,passive);
    surface.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')hold(e);},passive);
    window.addEventListener('pointerup',e=>{if(e.pointerType!=='touch')release();},passive);
    window.addEventListener('pointercancel',e=>{if(e.pointerType!=='touch')release();},passive);
    surface.addEventListener('wheel',e=>{if(relevant(e)&&e.deltaY)coast();},passive);
    surface.addEventListener('scroll',()=>{if(manual)coast();},passive);
    document.addEventListener('visibilitychange',()=>{
      held=false;
      if(document.hidden)stop();else start();
    });
    // Mouse drag is optional on desktop. Touch and trackpad stay entirely native.
    let drag=null,ignoreClickUntil=0;
    const host=main?book:root;
    host.addEventListener('pointerdown',e=>{
      if(e.pointerType!=='mouse'||e.button!==0||e.target.closest('textarea,input,select,button:not(.photo-slot),a,[contenteditable]'))return;
      drag={id:e.pointerId,x:e.clientX,y:e.clientY,top:root.scrollTop,started:false};
    });
    window.addEventListener('pointermove',e=>{
      if(!drag||drag.id!==e.pointerId||!(e.buttons&1))return;
      const dy=e.clientY-drag.y;
      if(!drag.started){
        if(Math.abs(dy)<8||Math.abs(dy)<Math.abs(e.clientX-drag.x))return;
        drag.started=true;
        host.setPointerCapture?.(drag.id);
        host.classList.add('dragging');
        window.getSelection()?.removeAllRanges();
      }
      root.scrollTop=drag.top-dy;
    });
    function finishDrag(e){
      if(!drag||e.pointerId!==drag.id)return;
      if(drag.started)ignoreClickUntil=performance.now()+160;
      host.classList.remove('dragging');
      drag=null;
    }
    window.addEventListener('pointerup',finishDrag);
    window.addEventListener('pointercancel',finishDrag);
    host.addEventListener('click',e=>{
      if(e.detail&&performance.now()<ignoreClickUntil){e.preventDefault();e.stopPropagation();}
    },true);
    host.addEventListener('dragstart',e=>{if(e.target.matches('img'))e.preventDefault();});
    return {start,stop,coast};
  }

  let autoPage=false, atEnd=false;
  const sheet=document.scrollingElement;
  const invitation=createReader(sheet,()=>opened&&autoPage&&!$('dialog[open]'),
    ()=>42,()=>{atEnd=true;setAutoPage(false);});
  function refreshNav(){
    const title=t(autoPage?'Tạm dừng thiệp và nhạc':atEnd?'Xem lại thiệp và nhạc':'Chạy tiếp thiệp và nhạc');
    disc.classList.toggle('is-running',autoPage);
    disc.setAttribute('aria-label',title);
    disc.title=title;
  }
  function setAutoPage(value){
    autoPage=value;
    refreshNav();
    if(value){playAudio();invitation.start();}
    else{invitation.stop();pauseAudio();}
  }
  function pausePages(){if(autoPage)setAutoPage(false);}
  function scrollToSection(id){
    const el=document.getElementById(id);
    if(!el)return;
    invitation.coast();
    el.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});
  }
  function startPages(){
    disc.hidden=false;
    if(!reduced.matches)setAutoPage(true);
    else refreshNav();
  }
  disc.addEventListener('click',()=>{
    if(autoPage){pausePages();return;}
    if(sheet.scrollTop>=sheet.scrollHeight-sheet.clientHeight-1){
      sheet.scrollTop=0;
      music.currentTime=0;
    }
    atEnd=false;
    setAutoPage(true);
  });
  window.addEventListener('scroll',()=>{
    if(atEnd&&sheet.scrollTop<sheet.scrollHeight-sheet.clientHeight-2){
      atEnd=false;refreshNav();
    }
  },{passive:true});
  document.addEventListener('wedding:lang',refreshNav);
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)music.pause();
    else if(autoPage)playAudio();
  });
  document.addEventListener('focusin',e=>{
    if(e.target.closest('#rsvp-form,#quick-form,#editor'))pausePages();
    else if(e.target.closest('dialog'))invitation.stop();
  });
  // Native focus restoration can scroll the opener into view. Return to the
  // exact reading position if the viewport has not been rotated or resized.
  let returnPosition=null;
  function openOverlay(dialog){
    invitation.stop();
    returnPosition={dialog,y:sheet.scrollTop,width:innerWidth};
    dialog.showModal();
  }
  all('dialog').forEach(dialog=>dialog.addEventListener('close',()=>{
    if(returnPosition?.dialog===dialog){
      if(innerWidth===returnPosition.width)sheet.scrollTop=returnPosition.y;
      returnPosition=null;
    }
    invitation.start();
  }));
  document.addEventListener('keydown',e=>{
    if(!opened||$('dialog[open]')||e.altKey||e.ctrlKey||e.metaKey)return;
    if(['PageDown','PageUp','ArrowDown','ArrowUp','Home','End',' ','Tab'].includes(e.key))invitation.coast();
  });
  document.body.classList.add('continuous');
  function burstHearts(){if(matchMedia('(prefers-reduced-motion: reduce)').matches){toast(t('Gửi đến hai bạn một trái tim yêu thương ♡'));return;}for(let i=0;i<9;i++){const heart=document.createElement('span');heart.textContent=i%2?'♡':'♥';heart.style.setProperty('--heart-x',`${Math.round((Math.random()-.5)*380)}px`);heart.style.setProperty('--heart-rotation',`${Math.round((Math.random()-.5)*80)}deg`);heart.style.animationDelay=`${i*.07}s`;heart.style.fontSize=`${19+Math.round(Math.random()*15)}px`;$('#heart-bursts').append(heart);setTimeout(()=>heart.remove(),3300);}}
  $('#heart-button').addEventListener('click',burstHearts);$('#more-hearts').addEventListener('click',burstHearts);
  $('#open-invitation').addEventListener('click',()=>{
    if(opened)return;opened=true;startWishes();$('#open-invitation').disabled=true;$('#museum').inert=false;document.body.classList.remove('is-closed');$('#entrance').classList.add('opening');window.scrollTo({top:0,behavior:'instant'});
    if(!reduced.matches)playAudio();
    const delay=reduced.matches?0:1120;
    setTimeout(()=>{$('#entrance').hidden=true;$('#museum').focus({preventScroll:true});startPages();},delay);
    updateJourney();
  });
  all('a[href^="#"]').forEach(link=>link.addEventListener('click',event=>{
    const id=link.getAttribute('href').slice(1);if(document.getElementById(id)){event.preventDefault();scrollToSection(id);}
  }));
  // In-app webviews (Zalo, Messenger, Facebook) often swallow target="_blank".
  all('#groom-map,#bride-map').forEach(link=>link.addEventListener('click',event=>{
    if(!/(Zalo|FBAN|FBAV|FB_IAB|Instagram|Line\/|MicroMessenger)/i.test(navigator.userAgent))return;
    if(!link.getAttribute('href')||link.getAttribute('aria-disabled')==='true')return;
    event.preventDefault();location.href=link.href;
  }));
  // The enlarged album is a continuous strip, with one full portrait per frame.
  const viewer=$('#lightbox'), stage=$('#slide-stage'), player=$('#slide-play');
  const galleryItems=()=>Array.from(all('#gallery .album-photo:not([hidden]) > img[src]:not([hidden])'));
  const positionText=n=>String(n).padStart(2,'0');
  let slides=[],index=-1,playing=false;
  const album=createReader(stage,()=>viewer.open&&playing,()=>stage.clientHeight/7.5,()=>setPlaying(false));
  function frameHeight(){return stage.scrollHeight/slides.length;}
  function showPosition(){
    if(!slides.length||!stage.clientHeight)return;
    const current=Math.min(slides.length-1,Math.max(0,Math.round(stage.scrollTop/frameHeight())));
    const first=stage.scrollTop<=1, last=stage.scrollTop+stage.clientHeight>=stage.scrollHeight-1;
    const prev=$('#slide-prev'),next=$('#slide-next');
    if(prev.disabled!==first)prev.disabled=first;
    if(next.disabled!==last)next.disabled=last;
    if(current===index)return;
    if(index>=0)slides[index].removeAttribute('id');
    index=current;
    slides[index].id='lightbox-image';
    $('#slide-count').textContent=slides.length>1?positionText(index+1)+' / '+positionText(slides.length):'';
  }
  function setPlaying(value){
    playing=value&&slides.length>1;
    player.classList.toggle('playing',playing);
    player.setAttribute('aria-label',t(playing?'Tạm dừng trình chiếu':'Tiếp tục trình chiếu'));
    $('#slide-count').setAttribute('aria-live',playing?'off':'polite');
    if(playing)album.start();else album.stop();
  }
  function viewPhoto(image,start){
    const items=image.closest('#gallery')?galleryItems():[image];
    const selected=items.indexOf(image);
    if(selected<0)return;
    slides=items.map(source=>{
      const picture=new Image();
      picture.alt=source.alt;
      picture.draggable=false;
      picture.decoding='async';
      picture.src=source.src;
      return picture;
    });
    index=-1;
    stage.replaceChildren(...slides);
    $('#slide-controls').hidden=slides.length<2;
    openOverlay(viewer);
    stage.scrollTop=frameHeight()*selected;
    showPosition();
    setPlaying(start&&selected<slides.length-1);
  }
  function advance(delta){
    if(!viewer.open||slides.length<2)return;
    setPlaying(false);
    const h=frameHeight();
    const dest=delta<0?Math.ceil((stage.scrollTop-1)/h)-1:Math.floor((stage.scrollTop+1)/h)+1;
    stage.scrollTo({top:h*dest,behavior:reduced.matches?'instant':'smooth'});
  }
  stage.addEventListener('scroll',showPosition,{passive:true});
  $('#album-start').addEventListener('click',()=>{
    const first=galleryItems()[0];
    if(first)viewPhoto(first,true);
  });
  all('.photo-slot').forEach(slot=>slot.addEventListener('click',()=>{
    const img=slot.querySelector(':scope > img');
    if(!img.hidden&&img.getAttribute('src'))viewPhoto(img,!reduced.matches);
    else if(!guestView)openEditor(slot.dataset.image);
    else toast(t('Ảnh cưới của hai bạn sẽ được bổ sung tại đây.'));
  }));
  player.addEventListener('click',()=>{
    if(!playing&&stage.scrollTop>=stage.scrollHeight-stage.clientHeight-1)stage.scrollTop=0;
    setPlaying(!playing);
  });
  $('#slide-prev').addEventListener('click',()=>advance(-1));
  $('#slide-next').addEventListener('click',()=>advance(1));
  viewer.addEventListener('keydown',e=>{
    if(['ArrowDown','ArrowUp','PageDown','PageUp'].includes(e.key)){
      e.preventDefault();
      advance(e.key.endsWith('Down')?1:-1);
    }
  });
  viewer.addEventListener('close',()=>{
    setPlaying(false);
    stage.replaceChildren();
    slides=[];index=-1;
  });
  reduced.addEventListener?.('change',()=>{
    if(reduced.matches){pausePages();if(viewer.open)setPlaying(false);}
  });
  let activeGift='';
  all('[data-gift]').forEach(button=>button.addEventListener('click',()=>{const side=button.dataset.gift;
    invitation.stop();
    if(!data[side+'QR']){scrollToSection('rsvp');setTimeout(()=>$('#rsvp-wish').focus({preventScroll:true}),350);return;}
    activeGift=side;$('#qr-title').textContent=side==='bride'?brideShort():groomShort();const image=$('#qr-image');image.hidden=false;image.src=data[side+'QR'];image.alt=t(side==='bride'?'Mã QR mừng cưới cô dâu':'Mã QR mừng cưới chú rể');
    $('#qr-caption').textContent=[data[side+'Bank'],data[side+'AccountName'],data[side+'Account']].filter(Boolean).join('\n');$('#copy-account').hidden=!data[side+'Account'];image.onerror=()=>{image.hidden=true;$('#qr-caption').textContent=t('Chưa tải được ảnh QR. Bạn thử lại sau nhé.');};openOverlay($('#qr-dialog'));
  }));
  $('#copy-account').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(data[activeGift+'Account']);toast(t('Đã sao chép số tài khoản.'));}catch{toast(t('Bạn có thể chọn và sao chép số tài khoản hiển thị bên trên.'));}});
  const line=$('#journey-line'), progress=$('#journey-progress'), stops=Array.from(all('.journey-stop'));
  let journeyTick=0,journeyVisible= !('IntersectionObserver' in window);
  function updateJourney(){
    journeyTick=0;
    if(!opened||!journeyVisible)return;
    const box=line.getBoundingClientRect();
    const height=innerHeight;
    const amount=Math.min(1,Math.max(0,(height*.72-box.top)/Math.max(1,box.height)));
    const passed=stops.map(stop=>stop.getBoundingClientRect().top<height*.78);
    progress.style.transform='scaleY('+amount+')';
    stops.forEach((stop,i)=>stop.classList.toggle('in-view',passed[i]));
  }
  if('IntersectionObserver' in window){
    new IntersectionObserver(([entry])=>{
      journeyVisible=entry.isIntersecting;
      if(journeyVisible)updateJourney();
    },{rootMargin:'120px 0px'}).observe(line);
  }
  window.addEventListener('scroll',()=>{
    if(journeyVisible&&!journeyTick)journeyTick=requestAnimationFrame(updateJourney);
  },{passive:true});
  window.addEventListener('resize',updateJourney);
  function randomId(){if(crypto.randomUUID)return crypto.randomUUID();return [...crypto.getRandomValues(new Uint8Array(16))].map(n=>n.toString(16).padStart(2,'0')).join('');}
  try{guestId=localStorage.getItem('wedding-guest-id')||randomId();localStorage.setItem('wedding-guest-id',guestId);$('#rsvp-name').value=localStorage.getItem('wedding-guest-name')||'';}catch{guestId=randomId();}
  function updateQuickName(){const name=$('#rsvp-name').value.trim();$('#quick-name').textContent=name||t('Tên của bạn');$('#quick-name').title=name||t('Điền tên của bạn để gửi lời chúc');}
  $('#rsvp-name').addEventListener('input',updateQuickName);$('#quick-name').addEventListener('click',()=>{scrollToSection('rsvp');setTimeout(()=>$('#rsvp-name').focus({preventScroll:true}),350);});
  const wc=(vi,zh)=>I18N?.lang==='zh'?zh:vi;
  const bubble=document.createElement('aside');bubble.id='wish-float';
  const wishStyle=document.createElement('style');
  wishStyle.textContent=`
    #wish-float{position:fixed;z-index:120;left:50%;transform:translateX(-50%);width:314px;max-width:calc(100vw - 98px);background:rgba(255,252,248,.97);border:1px solid #ebd4cf;border-radius:17px;box-shadow:0 5px 22px #46252120;color:#482e32;font:14px/1.4 system-ui;display:none}
    #wish-float button,#wish-reader button{border:0;background:none;color:inherit;font:inherit;cursor:pointer;padding:0;letter-spacing:normal;text-transform:none}
    #wish-float .wish-open{display:block;width:100%;text-align:left;padding:9px 40px 10px 14px;box-sizing:border-box;border-radius:17px}
    #wish-float .wish-head{display:flex;align-items:center;gap:6px;color:#913e57;font-size:13px}
    #wish-float strong{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    #wish-float small{white-space:nowrap;font-size:11px;color:#765e60}
    #wish-float .wish-preview{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;white-space:normal;margin-top:2px;overflow-wrap:anywhere}
    #wish-float .wish-hide{position:absolute;right:0;top:0;width:40px;height:42px;color:#864d59;font-size:21px}
    #wish-reader{box-sizing:border-box;width:min(360px,90vw);max-height:75vh;margin:auto;padding:22px;background:#fffcf8;border:1px solid #ebd4cf;border-radius:22px;font:16px/1.55 system-ui;color:#482e32;text-align:left;overflow-wrap:anywhere}
    #wish-reader::backdrop{background:#32182465}
    #wish-reader strong{color:#913e57}
    #wish-reader p{max-height:42vh;overflow:auto;white-space:pre-wrap;margin:14px 0;overscroll-behavior:contain;font:inherit;color:inherit}
    #wish-reader button{display:block;width:100%;padding:10px;border-radius:24px;background:#963f5a;color:white}
  `;
  document.head.append(wishStyle);
  bubble.innerHTML='<button type="button" class="wish-open" aria-haspopup="dialog"><span class="wish-head"><strong></strong><small></small></span><span class="wish-preview"></span></button><button type="button" class="wish-hide">×</button>';
  const wishReader=document.createElement('dialog');wishReader.id='wish-reader';wishReader.setAttribute('aria-labelledby','wish-author');
  wishReader.innerHTML='<strong id="wish-author"></strong><p tabindex="0"></p><button type="button"></button>';
  document.body.append(bubble,wishReader);
  const wishOpen=bubble.firstChild,wishHide=bubble.lastChild,seenWishes=new Set();
  let messages=[],currentWish=null,muted=false,reading=false,serial=0,hideTimer,nextWishAt=0;
  const wishKey=w=>JSON.stringify([w.createdAt,w.name,w.message]);
  function dismiss(){bubble.style.display='none';clearTimeout(hideTimer);currentWish=null;nextWishAt=Date.now()+4500}
  wishHide.onclick=()=>{muted=true;dismiss()};
  wishOpen.onclick=()=>{
    if(!currentWish)return;
    wishReader.firstChild.textContent='♡ '+currentWish.name;
    wishReader.children[1].textContent=currentWish.message;
    wishReader.lastChild.textContent=wc('Đóng','关闭');
    dismiss();wishReader.showModal();wishReader.children[1].scrollTop=0;
  };
  wishReader.lastChild.onclick=()=>wishReader.close();
  wishReader.onclose=()=>{nextWishAt=Date.now()+4500};
  document.addEventListener('focusin',e=>{if(e.target.matches('input,textarea,select')&&currentWish)dismiss()});
  function showNext(){
    if(currentWish||Date.now()<nextWishAt||!opened||!messages.length||muted||document.hidden||document.querySelector('dialog[open],input:focus,textarea:focus,select:focus')||busy)return;
    const w=currentWish=messages.shift();seenWishes.add(wishKey(w));
    const secs=Math.max(0,(Date.now()-w.createdAt)/1000);
    const unit=secs<3600?'minute':secs<86400?'hour':'day';
    const age=secs<60?wc('Vừa xong','刚刚'):new Intl.RelativeTimeFormat(locale()).format(-Math.floor(secs/({minute:60,hour:3600,day:86400}[unit])),unit);
    wishHide.setAttribute('aria-label',wc('Ẩn lời chúc trong phiên này','本次隐藏祝福'));
    wishOpen.title=wc('Chạm để đọc toàn bộ lời chúc','点击查看完整祝福');
    wishOpen.firstChild.firstChild.textContent='♡ '+w.name;wishOpen.firstChild.lastChild.textContent=age;
    wishOpen.lastChild.textContent=w.message;bubble.style.display='block';
    if(!reduced.matches)bubble.animate([{opacity:0,translate:'0 -6px'},{opacity:1,translate:'0 0'}],{duration:300});
    hideTimer=setTimeout(dismiss,8000);
  }
  function getWishes(){
    if(reading||muted||!opened||document.hidden||!wishesApi?.configured)return;
    reading=true;const cb='__wedding_jsonp_'+Date.now()+'_'+(++serial+500000),tag=document.createElement('script');
    const url=new URL(window.WEDDING_CONNECTION.googleSheetsUrl);url.searchParams.set('action','wishes');url.searchParams.set('callback',cb);
    function finish(){clearTimeout(timer);tag.remove();delete window[cb];reading=false}
    const timer=setTimeout(finish,15000);tag.onerror=finish;
    window[cb]=body=>{finish();if(!body?.ok||!Array.isArray(body.items))return;
      if(muted)return;
      const available=new Map();
      for(const w of body.items){
        if(!w||typeof w.name!=='string'||typeof w.message!=='string'||!w.message.trim()||!Number.isFinite(w.createdAt))continue;
        const key=wishKey(w);if(!seenWishes.has(key))available.set(key,w);
      }
      messages=messages.filter(w=>available.delete(wishKey(w)));
      messages.push(...available.values());showNext();    };tag.src=url.href;document.head.append(tag);
  }
  function startWishes(){setTimeout(getWishes,1300);setInterval(getWishes,45000);setInterval(showNext,1000)}
  function chooseAudience(name){return new Promise(resolve=>{
    const dialog=document.createElement('dialog');dialog.style.cssText='margin:auto;padding:24px;border:0;border-radius:22px;width:min(355px,90vw);box-sizing:border-box;color:#482e32;background:#fffaf5;text-align:center;box-shadow:0 12px 48px #34232240;font:15px/1.5 system-ui';
    const txt=document.createElement('p');txt.style.cssText='margin:0 0 16px;overflow-wrap:anywhere';txt.textContent=wc('Hiện tên “'+name+'” và lời chúc cho mọi người trên thiệp? Lựa chọn tham dự luôn được giữ riêng.','是否在请柬上公开显示“'+name+'”和祝福？出席选择始终保密。');dialog.append(txt);
    for(const [value,label] of [['public',wc('Gửi công khai','公开发送')],['private',wc('Chỉ gửi cô dâu chú rể','仅发给新人')],['cancel',wc('Quay lại','返回')]]){const btn=document.createElement('button');btn.type='button';btn.textContent=label;btn.style.cssText='cursor:pointer;display:block;width:100%;border:0;border-radius:22px;padding:11px;margin-top:7px;font:inherit;background:'+(value==='public'?'#953b56;color:white':value==='private'?'#f5e6e6;color:#7d2943':'transparent;color:#755');btn.onclick=()=>dialog.close(value);dialog.append(btn)}
    dialog.onclose=()=>{const v=dialog.returnValue;dialog.remove();resolve(v)};document.body.append(dialog);dialog.showModal();
  })}
  function setupPrivateRsvp(){
    const note=$('#rsvp-form .form-note');
    if(note)note.textContent=wc('Bạn có thể gửi lời chúc công khai hoặc riêng tư. Xác nhận tham dự luôn được giữ riêng.','祝福可选择公开或仅发给新人，出席确认始终保密。');
    const book=$('#guestbook'),heading=$('#guestbook-count')?.parentElement,refresh=$('#refresh-wishes');
    if(refresh){refresh.disabled=true;refresh.style.setProperty('display','none','important');}
    if(guestView){if(heading)heading.style.setProperty('display','none','important');if(book){book.replaceChildren();book.style.setProperty('display','none','important');}}
    else if(book){
      if($('#guestbook-count'))$('#guestbook-count').textContent='SỔ LỜI CHÚC · QUẢN LÝ';
      if(!book.querySelector('#private-wish-manager')){
        const card=document.createElement('div');card.className='guestbook-empty';
        const text=document.createElement('p');text.textContent='Danh sách phản hồi chỉ được xem trong Google Sheets bởi tài khoản có quyền.';
        const link=document.createElement('a');link.id='private-wish-manager';link.href='https://drive.google.com/drive/u/0/search?q=Thi%E1%BB%87p%20c%C6%B0%E1%BB%9Bi%20%E2%80%93%20X%C3%A1c%20nh%E1%BA%ADn%20tham%20d%E1%BB%B1%20v%C3%A0%20l%E1%BB%9Di%20ch%C3%BAc';link.target='_blank';link.rel='noopener noreferrer';link.textContent='Mở Google Drive để xem bảng phản hồi ↗';link.style.cssText='display:inline-block;margin-top:12px;text-decoration:underline;font-weight:600';card.append(text,link);book.replaceChildren(card);
      }
    }
    if(!(wishesApi&&wishesApi.configured)){
      $('#rsvp-send').disabled=true;$('#quick-send').disabled=true;
      $('#rsvp-status').textContent=t('Thiệp chưa mở nhận phản hồi trực tuyến. Bạn vui lòng liên hệ cô dâu/chú rể để xác nhận.');
    }
  }
  async function sendWish(name,message,attendance,quick=false){
    if(busy)return;if(!(wishesApi&&wishesApi.configured)){toast(t('Thiệp chưa mở nhận phản hồi trực tuyến.'));return;}busy=true;dismiss();
    const choice=message?await chooseAudience(name):'private';
    if(!['public','private'].includes(choice)){busy=false;return}
    const publicWish=choice==='public';$('#rsvp-send').disabled=true;$('#quick-send').disabled=true;$('#rsvp-status').textContent=t('Đang gửi lời chúc…');$('#rsvp-status').classList.remove('error');
    const fingerprint=JSON.stringify([name,message,attendance,publicWish]);if(!pendingSubmission||pendingSubmission.fingerprint!==fingerprint)pendingSubmission={fingerprint,id:randomId()};
    try{
      const body=await wishesApi.submit({name,message,attendance,publicWish,guestId,submissionId:pendingSubmission.id});
      if(!body.saved)throw Error(t('Chưa xác nhận được lời chúc đã lưu. Bạn thử lại nhé.'));
      if(publicWish)setTimeout(getWishes,4000);pendingSubmission=null;$('#rsvp-status').textContent=t('Đã lưu lời chúc và xác nhận của bạn. Cảm ơn bạn thật nhiều ♡');$('#rsvp-wish').value='';if(quick)$('#quick-wish').value='';
      try{localStorage.setItem('wedding-guest-name',name);}catch{}updateQuickName();toast(t('Đã gửi và lưu lời chúc. Cảm ơn bạn ♡'));burstHearts();
    }catch(error){const message=error instanceof Error&&error.message!=='Failed to fetch'?error.message:t('Chưa kết nối được. Lời chúc vẫn được giữ để bạn gửi lại.');$('#rsvp-status').textContent=message;$('#rsvp-status').classList.add('error');toast(message);}
    finally{busy=false;$('#rsvp-send').disabled=false;$('#quick-send').disabled=false;}
  }
  $('#rsvp-form').addEventListener('submit',event=>{event.preventDefault();const name=$('#rsvp-name').value.trim(),message=$('#rsvp-wish').value.trim(),attendance=$('#rsvp-form input[name="attendance"]:checked').value;
    if(!name){$('#rsvp-name').focus();return;}if(attendance==='wish'&&!message){$('#rsvp-wish').focus();toast(t('Bạn viết thêm một lời chúc nhỏ nhé.'));return;}sendWish(name,message,attendance);
  });
  $('#quick-form').addEventListener('submit',event=>{event.preventDefault();const message=$('#quick-wish').value.trim(),name=$('#rsvp-name').value.trim();if(!message)return;
    if(!name){$('#rsvp-wish').value=message;scrollToSection('rsvp');setTimeout(()=>$('#rsvp-name').focus({preventScroll:true}),350);toast(t('Cho chúng mình biết tên của bạn trước nhé.'));return;}sendWish(name,message,'wish',true);
  });
  document.addEventListener('wedding:lang',()=>{render();updateAudio();updateQuickName();setMusicStatus(musicStatusKey);setupPrivateRsvp();});
  render();updateAudio();setInterval(updateCountdown,1000);setupPrivateRsvp();
})();
