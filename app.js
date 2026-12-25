(()=>{
'use strict';
const app=document.getElementById('podhod-app');
const main=app.querySelector('#pp-main');
const alertBox=app.querySelector('#pp-alert');
const $=q=>main.querySelector(q);
const k='podhod.personal.B.v1:'+new URL('.',location.href).pathname;
const days=['Грудь и трицепс','Спина и бицепс','Грудь и плечи','Спина и плечи'];

// Название, число подходов, цель, начальный вес, подсказка, единица веса.
const leg=['Жим ногами',2,'10–12','','Подберите лёгкий вес на этом тренажёре. Оставьте 3–4 повтора в запасе.'];
const curl=['Сгибание ног в тренажёре',2,'10–12','','Начните с лёгкой нагрузки. Оставьте 3–4 повтора в запасе.'];
const press=['Жим от груди в тренажёре',3,'8–12','40,8','Ориентир для знакомого тренажёра. На новом подберите вес заново.'];
const fly=['Махи гантелями в стороны',2,'12–15','6','Вписывайте вес одной гантели.','each'];
const abs=['Скручивания на пресс',2,'12–20','0','Начните с собственного веса. Указывайте только дополнительное отягощение.','body'];
const row=['Тяга блока к животу',3,'8–12','40,8','Сохраняйте полную амплитуду. При необходимости снизьте вес.'];
const assisted=['Подтягивания на гравитроне',3,'6–10','40','Записывайте вес противовеса. Чем меньше помощь гравитрона, тем сложнее подтягиваться.','assist'];
const plan=[
  [
    ['Жим штанги лёжа',3,'6–8','42,5','После разминки попробуйте 42,5 кг с учётом грифа. Оставьте пару повторов в запасе и жмите со страховкой.','bar'],
    row,leg,curl,
    ['Сведение рук в тренажёре',2,'10–15','27,2','Ориентир для знакомого тренажёра.'],
    fly,
    ['Разгибание рук на блоке',2,'10–15','22,7','Ориентир для того же блока и рукояти.'],
    abs
  ],
  [
    assisted,press,
    ['Тяга блока к животу',2,'10–12','36,2','Здесь тяга идёт после подтягиваний. Подберите вес с запасом на два повтора.'],
    ['Разведение на заднюю дельту',2,'12–15','12,5','Ориентир для знакомого тренажёра.'],
    ['Бицепс на наклонной скамье',2,'10–12','6','Указывайте вес одной гантели.','each'],
    abs
  ],
  [
    ['Жим штанги лёжа',3,'8–10','40','Здесь жим легче, чем в первой тренировке. Вес включает гриф. Жмите со страховкой.','bar'],
    ['Тяга верхнего блока к груди',3,'8–12','40,8','Ориентир для того же верхнего блока.'],
    leg,curl,
    ['Брусья в тренажёре',2,'8–12','36,7','Ориентир для тренажёра с отягощением. Если используется противовес, подберите помощь заново.'],
    fly,abs
  ],
  [
    assisted,row,press,
    ['Тяга верхнего блока к груди',2,'10–12','36,2','После тяги к животу начните с более лёгкого веса.'],
    ['Жим гантелей вверх сидя',2,'8–12','10','Начните по 10 кг, если раньше жали гантели. Записывайте вес одной гантели.','each'],
    ['Молотковые сгибания рук',2,'10–12','','Подберите лёгкие гантели с запасом на 2–3 повтора. Укажите вес одной гантели.','each'],
    abs
  ]
];

const paths={
 grip:'M8 5h.2M16 5h.2M8 12h.2M16 12h.2M8 19h.2M16 19h.2',
 left:'M14 5l-7 7 7 7',right:'M9 5l7 7-7 7',down:'M5 9l7 7 7-7',up:'M5 15l7-7 7 7',
 arrow:'M4 12h16m-7-7 7 7-7 7',add:'M12 5v14M5 12h14',minus:'M5 12h14',
 tick:'M5 12l4.5 4.5L19 6.7',swap:'M3 8h17l-4-4M21 16H4l4 4',
 info:'M12 10.8V17m0-10v.2M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0',
 history:'M3 5v5h5M3.3 10a9 9 0 1 1 1.3 7M12 7v5l3 2',
 list:'M8 6h13M8 12h13M8 18h13M3.4 6h.2M3.4 12h.2M3.4 18h.2',
 flag:'M5 21V4c4 3 9-3 15 0v10c-6-3-11 3-15 0',
 calendar:'M6 4h12q3 0 3 3v11q0 3-3 3H6q-3 0-3-3V7q0-3 3-3M8 2v4M16 2v4M3 10h18',
 sparkle:'M10 3c0 6 3 9 8 9-5 0-8 3-8 9 0-6-3-9-8-9 5 0 8-3 8-9M19 2v6m-3-3h6'
};
const icon=(name,size=18)=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[name]+'"/></svg>';
const mark='<svg width="37" height="27" viewBox="0 0 39 28" aria-hidden="true" fill="currentColor"><g transform="skewX(-14) translate(4 0)"><rect x="1" y="12" width="36" height="4" rx="1"/><rect x="4" y="6" width="4.3" height="16" rx="1.2"/><rect x="10" y="2" width="5.6" height="24" rx="1.4"/><rect x="22.4" y="2" width="5.6" height="24" rx="1.4"/><rect x="29.7" y="6" width="4.3" height="16" rx="1.2"/></g></svg>';
function art(){
  const defs='<defs><linearGradient id="pp-chrome" x2="0" y2="1"><stop stop-color="#7c828a"/><stop offset=".24" stop-color="#eef1f4"/><stop offset=".49" stop-color="#adb5c2"/><stop offset=".69" stop-color="#636c7a"/><stop offset="1" stop-color="#353b44"/></linearGradient><linearGradient id="pp-rim" x1=".2" y1="0" x2=".8" y2="1"><stop stop-color="#616976"/><stop offset=".24" stop-color="#434852"/><stop offset=".75" stop-color="#25292f"/><stop offset="1" stop-color="#0b0c0e"/></linearGradient><linearGradient id="pp-lime" x1=".14" y1="0" x2=".72" y2="1"><stop stop-color="#e2ff9f"/><stop offset=".47" stop-color="var(--pp-action)"/><stop offset="1" stop-color="#74a930"/></linearGradient></defs>';
  function disk(x,r,bright){
    const fill=bright?'url(#pp-lime)':'url(#pp-rim)';
    return '<g transform="translate('+x+' 63) scale(.64 1)"><ellipse cx="15" rx="'+r+'" ry="'+r+'" fill="'+(bright?'#72a936':'#13171c')+'"/><rect y="-'+r+'" width="15" height="'+r*2+'" fill="'+(bright?'#80b842':'url(#pp-rim)')+'"/><circle r="'+r+'" fill="'+fill+'" stroke="'+(bright?'#dafd97':'#747881')+'" stroke-width=".9"/><circle r="'+(r-5)+'" fill="none" stroke="#11151b" opacity=".34" stroke-width="2"/><circle r="'+(r-7)+'" fill="none" stroke="#fff" opacity=".22"/><circle r="'+(r*.48)+'" fill="none" stroke="#06090d" opacity=".32" stroke-width="2"/><circle r="13" fill="#171c22" stroke="#7d8593" stroke-width="2"/><path d="M-19 -23q19-16 38 0M-19 23q19 16 38 0" fill="none" stroke="#13171a" opacity=".26" stroke-width="4" stroke-linecap="round"/></g>';
  }
  return '<svg class="pp-weights" viewBox="0 0 150 126" aria-hidden="true">'+defs+'<g transform="rotate(-31 80 63)"><rect x="42" y="57" width="130" height="12" rx="3" fill="url(#pp-chrome)"/>'+disk(105,46,false)+disk(89,46,true)+disk(72,46,false)+'<rect x="63" y="52" width="9" height="22" rx="3" fill="url(#pp-chrome)"/><rect x="24" y="55" width="42" height="16" fill="url(#pp-chrome)"/><ellipse cx="24" cy="63" rx="5.5" ry="8" fill="#919aa3"/><ellipse cx="24" cy="63" rx="3.8" ry="6" fill="#262b31"/><path d="M30 59h29" stroke="#fbfcfd" opacity=".75"/></g></svg>';
}
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
function btn(a,body,cls='',attrs=''){return '<button type="button" class="'+cls+'" data-pp="'+a+'" '+attrs+'>'+body+'</button>'}
const date=(v,time=false)=>new Date(v).toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric',...(time?{hour:'2-digit',minute:'2-digit'}:{})});
const shortDate=v=>new Date(v).toLocaleDateString('ru-RU',new Date(v).getFullYear()===new Date().getFullYear()?{day:'numeric',month:'long'}:{day:'2-digit',month:'2-digit',year:'numeric'});
const plural=(n,k)=>n+' '+(n%100>=11&&n%100<=14?k[2]:n%10===1?k[0]:n%10>=2&&n%10<=4?k[1]:k[2]);
const sets=n=>plural(n,['подход','подхода','подходов']);
const exs=n=>plural(n,['упражнение','упражнения','упражнений']);
const total=items=>items.reduce((a,b)=>a+b[1],0);
const clean=n=>String(n??'').trim().replace('.',',');
const weight=w=>/^([0-9]{1,4})([.,][0-9]{1,3})?$/.test(w.trim());
const rep=r=>/^[0-9]{1,3}$/.test(r.trim())&&Number(r)>0;
const done=pair=>weight(pair[0])&&rep(pair[1]);
const sum=rows=>rows.flat().filter(done).length;
const norm=s=>s.trim().replace(/\s+/g,' ').toLocaleLowerCase('ru').replaceAll('ё','е');
const block=()=>({history:[],draft:null});
const fresh=()=>({v:1,t:0,who:0,day:0,at:0,mode:'home',people:[plan.map(block),plan.map(block)]});
const valid=s=>s?.v===1&&s.people?.length===2&&s.people.every(p=>p?.length===4)&&[0,1].includes(s.who)&&!!plan[s.day];
const current=()=>s.people[s.who][s.day];
const draft=()=>current().draft;
const template=()=>current().items||plan[s.day];
let s=fresh(),hint=false,message='',returnTo='list',editId=-1,detail=0,toolsAt=-1;
function getState(){
  try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}
}
function apply(snapshot){
  if(!valid(snapshot))return false;
  s=snapshot;
  if(!['home','list','exercise'].includes(s.mode)||!draft())s.mode='home';
  if(s.mode==='exercise'&&!draft().items[s.at])s.mode='list';
  return true;
}
function save(){
  s.t=Math.max(Date.now(),s.t+1);
  const log={...s,mode:s.mode==='record'?'home':s.mode==='edit'||s.mode==='finish'?returnTo:s.mode};
  try {
    localStorage.setItem(k, JSON.stringify(log));
    alertBox.textContent='';
    return true;
  } catch {
    alertBox.textContent='Не удалось сохранить дневник. Проверьте свободное место и разрешите браузеру хранить данные.';
    return false;
  }
}
function prior(item){
  for(const record of current().history){
    const entry=record.data.find(r=>norm(r[0])===norm(item[0])&&r[2].length);
    if(entry)return {time:record.time,pairs:entry[2]};
  }
}
function pairsFor(item){
  const prev=prior(item)?.pairs;
  const first=current().history.length===0;
  return Array.from({length:item[1]},(_,i)=>[prev?.[i]?.[0]??prev?.[prev.length-1]?.[0]??(first?item[3]||'':item[5]==='body'?'0':''),'']);
}
function begin(){
  if(!draft()){
    const items=template().map(t=>t.slice());
    current().draft={items,rows:items.map(pairsFor)};
  }
}
function navigate(mode,preserve=false){
  toolsAt=-1;s.mode=mode;hint=false;if(!preserve)message='';
  save();render();
  window.scrollTo(0,0);
}
function header(){
  return '<div class="pp-flex"><div class="pp-logo">'+mark+'ПОДХОД</div><div class="pp-switch" role="group" aria-label="Чей дневник">'+['Влад','Саша'].map((l,i)=>btn('person:'+i,l,'','aria-pressed="'+(s.who===i)+'"')).join('')+'</div></div>'+
   '<nav aria-label="Выбрать тренировку" class="pp-days" style="--rail:'+days.map((_,i)=>s.day===i?'2.45fr':'1fr').join(' ')+'">'+days.map((_,i)=>btn('day:'+i,(i===s.day?'Тренировка ':'')+(i+1)+(s.people[s.who][i].draft&&i!==s.day?'<i></i>':''),'','aria-pressed="'+(i===s.day)+'" aria-label="Тренировка '+(i+1)+'"')).join('')+'</nav>'
}
const crumb=(label,action,note='')=>'<div class="pp-flex pp-crumb">'+btn(action,icon('left',17)+label,'pp-back')+'<span class="pp-count">'+note+'</span></div>';
const hero=(title,desc)=>'<div class="pp-hero">'+art()+'<h1>'+esc(title)+'</h1><div class="pp-desc">'+esc(desc)+'</div></div>';
const badge=(n,completed=false)=>'<span class="pp-set'+(completed?' pp-ok':'')+'">'+(completed?icon('tick',18):n)+'</span>';
const entries=()=>draft()?.items||template();

// Drag handles are separate buttons so tapping an exercise still opens its sets.
function exercises(active){
  return '<div class="pp-paper pp-order">'+entries().map((it,i,items)=>{
    const complete=active?draft().rows[i].filter(done).length:0;
    const dose=it[1]+' × '+esc(it[2]);
    const title=esc(it[0]);
    const head=badge(i+1,complete===it[1])+'<span class="pp-grow">'+title;
    const line=active?
      btn('open:'+i,head+'<span class="pp-sub">'+dose+'</span></span><span class="pp-n">'+complete+' / '+it[1]+'</span>'+icon('right',15),'pp-item'):
      btn('tools:'+i,head+'</span><span class="pp-n">'+dose+'</span>','pp-item');
    const grip=btn('tools:'+i,icon('grip',22),'pp-grip','data-grab="'+i+'" aria-label="Переместить — '+title+'" aria-expanded="'+(i===toolsAt)+'"');
    const controls=i===toolsAt?'<div class="pp-row-controls">'+
      btn('up:'+i,icon('up')+'Выше','',i===0?'disabled':'')+
      btn('down:'+i,icon('down')+'Ниже','',i===items.length-1?'disabled':'')+
      btn('modify:'+i,icon('swap')+'Заменить')+'</div>':'';
    return '<div class="pp-sort" data-pos="'+i+'"><div class="pp-line">'+line+grip+'</div>'+controls+'</div>';
  }).join('')+'</div>';
}
function home(){
  const h=current().history,items=draft()?.items||template();
  return (message?'<div role="status" class="pp-save">'+icon('tick')+esc(message)+'</div>':'')+
    '<div class="pp-home">'+hero(days[s.day],exs(items.length)+' · '+sets(total(items)))+'</div>'+
    btn('add',draft()?icon('arrow',21)+'Продолжить тренировку':icon('add',22)+'Добавить тренировку','pp-cta')+
    (draft()?'<p class="pp-detail">Записано '+sum(draft().rows)+' из '+sets(total(items))+'</p>':'')+
    '<div class="pp-head pp-topgap"><h2>История</h2><span class="pp-count">'+h.length+'</span></div><div class="pp-paper">'+
    (h.length?h.map((r,i)=>btn('history:'+i,icon('calendar',19)+'<span class="pp-grow">'+esc(date(r.time,true))+'<span class="pp-sub">'+exs(r.data.filter(x=>x[2].length).length)+' · '+sets(r.data.reduce((a,x)=>a+x[2].length,0))+'</span></span>'+icon('right'),'pp-item')).join(''):'<div class="pp-plain">'+icon('history',20)+'Пока нет завершённых тренировок</div>')+'</div>'+
    '<div class="pp-head"><h2>Упражнения</h2>'+btn('extra',icon('add')+'Добавить','pp-add')+'</div>'+
    exercises(false)+'<div class="pp-order-note">Чтобы изменить порядок, потяните за точки справа.</div>';
}
function listing(){
  const d=draft(),n=sum(d.rows),max=total(d.items);
  return crumb('Обзор и история','home',n+' из '+sets(max))+'<h2>'+days[s.day]+'</h2><div class="pp-prog" aria-label="Подходы">'+d.rows.flat().map(p=>'<i class="'+(done(p)?'done':'')+'"></i>').join('')+'</div>'+exercises(true)+'<div class="pp-stack">'+btn('extra',icon('add')+'Добавить упражнение','pp-secondary')+btn('finish',icon('flag')+'Завершить тренировку','pp-cta')+'</div><div class="pp-warn" role="alert"></div>';
}
function starter(it){
  if(current().history.length||!it[4]||!it[4].trim())return '';
  let label=it[3]?'Для старта '+it[3]+' кг':'Начните с лёгкого веса';
  if(it[5]==='bar')label+=' с грифом';
  if(it[5]==='each'&&it[3])label+=' на руку';
  if(it[5]==='assist')label+=' помощи';
  if(it[5]==='body')label='Начните с собственного веса';
  return '<div class="pp-hint">'+btn('advice',icon('sparkle',16)+esc(label)+icon(hint?'up':'down',15),'','aria-expanded="'+hint+'"')+(hint?'<p>'+esc(it[4])+'</p>':'')+'</div>';
}
function field(i,k,v){
  const isKg=k===0;
  return '<input type="text" inputmode="'+(isKg?'decimal':'numeric')+'" autocomplete="off" enterkeyhint="next" data-row="'+i+'" data-col="'+k+'" maxlength="'+(isKg?8:3)+'" aria-label="'+(isKg?'Вес':'Повторы')+', подход '+(i+1)+'" value="'+esc(v)+'" placeholder="—">';
}
function exercise(){
  const d=draft(),i=s.at,it=d.items[i],prev=prior(it),rows=d.rows[i];
  const grid='pp-grid'+(prev?' pp-prev':'');
  const unit={assist:'Помощь, кг',body:'Доп. кг',each:'Кг на руку'}[it[5]]||'Вес, кг';
  const numbers=rows.map((p,j)=>{
    const saved=prev?.pairs[j];
    return '<div class="'+grid+'"><div data-check="'+j+'">'+badge(j+1,done(p))+'</div>'+(prev?'<div class="pp-last">'+(saved?esc(saved[0])+' × '+esc(saved[1]):'—')+'</div>':'')+field(j,0,p[0])+field(j,1,p[1])+'</div>'
  }).join('');
  const hasNext=i+1<d.items.length;
  return crumb('Все упражнения','list',(i+1)+' из '+d.items.length)+
    '<div class="pp-paper">'+hero(it[0],sets(it[1])+' · '+it[2]+' повт.')+starter(it)+
    (prev?'<div class="pp-hint">'+btn('prior',icon('history',17)+'Прошлый раз · '+esc(shortDate(prev.time))+icon('right',16))+'</div>':'')+
    '<div class="'+grid+' pp-labels"><span>Подход</span>'+(prev?'<span>Было</span>':'')+'<span>'+unit+'</span><span>Повторы</span></div>'+numbers+
    '<div class="pp-tools">'+btn('more',icon('add')+'Подход')+
    (rows.length>1?btn('less',icon('minus'),'','aria-label="Убрать последний подход"'):'')+
    btn('swap',icon('swap')+'Заменить')+'</div></div>'+
    '<div class="pp-warn" role="alert"></div><div class="pp-next">'+(i?btn('open:'+(i-1),icon('left',20),'pp-secondary','aria-label="Предыдущее упражнение"'):'')+
    (hasNext?btn('open:'+(i+1),'<span>'+esc(d.items[i+1][0])+'</span>'+icon('arrow',21),'pp-cta'):btn('list','Все упражнения'+icon('list',21),'pp-cta'))+'</div>'+
    btn('finish',icon('flag',17)+'Завершить тренировку','pp-finish');
}
function editor(){
  const it=entries()[editId],adding=!it;
  return crumb('Назад','back')+'<div class="pp-paper pp-form"><h2>'+(adding?'Новое упражнение':'Заменить упражнение')+'</h2>'+
    (adding?'':'<p>Вместо «'+esc(it[0])+'»</p>')+
    '<div class="pp-stack"><label>Название<input maxlength="84" id="pp-name" autocomplete="off" placeholder="Жим штанги в наклоне"></label>'+
    '<div class="pp-flex"><label>Подходы<input id="pp-sets" inputmode="numeric" maxlength="2" value="'+(it?.[1]||3)+'"></label>'+
    '<label>Повторы<input id="pp-range" maxlength="12" value="'+esc(it?.[2]||'8–12')+'"></label></div>'+
    '<p>Изменение сохранится для следующих занятий в этом профиле. История останется прежней.</p>'+
    (it&&draft()?.rows[editId].some(p=>p[1])?'<div class="pp-warn">При замене упражнения записи «'+esc(it[0])+'» в текущей тренировке будут удалены.</div>':'')+
    '<div id="pp-form-error" class="pp-warn" role="alert"></div>'+btn('commit',adding?'Добавить упражнение':'Заменить упражнение','pp-cta')+btn('back','Отмена','pp-secondary')+'</div></div>';
}
function record(){
  const rec=current().history[detail];
  const count=rec.data.reduce((a,t)=>a+t[2].length,0);
  return crumb(returnTo==='exercise'?'К упражнению':'К истории','back')+'<h2>'+esc(date(rec.time,true))+'</h2><p class="pp-detail">'+days[s.day]+' · '+sets(count)+'</p><div class="pp-paper pp-topgap">'+
    rec.data.map(t=>'<div class="pp-rec"><h3>'+esc(t[0])+'</h3><span class="pp-sub">'+({each:'Вес одной гантели',assist:'Вес противовеса',body:'Дополнительный вес',bar:'Вес вместе с грифом'}[t[1]]||'Вес и повторы')+'</span><p>'+(t[2].length?t[2].map(p=>esc(p[0])+' кг × '+esc(p[1])).join(' &nbsp;·&nbsp; '):'Пропущено')+'</p></div>').join('')+'</div>';
}
function finishPage(){
  const d=draft(),n=sum(d.rows),max=total(d.items);
  return crumb('Назад','back')+'<div class="pp-paper pp-form"><h2>Завершить тренировку?</h2>'+
    '<p>Записано '+n+' из '+sets(max)+'. '+(n<max?'Пустые подходы не попадут в результаты.':'Все подходы заполнены.')+'</p>'+
    '<div class="pp-topgap">'+d.items.map((it,i)=>d.rows[i].some(done)?'<div class="pp-rec"><h3>'+esc(it[0])+'</h3><p>'+d.rows[i].filter(done).map(p=>esc(p[0])+' кг × '+esc(p[1])).join(' · ')+'</p></div>':'').join('')+'</div>'+
    '<div class="pp-stack">'+btn('save',icon('tick')+'Сохранить результат','pp-cta')+btn('back','Вернуться к тренировке','pp-secondary')+'</div></div>';
}
function render(){
  main.innerHTML=header()+({home,exercise,list:listing,edit:editor,record,finish:finishPage}[s.mode]||home)();
  document.getElementById('install-info').hidden=s.mode!=='home';
}
function edit(which){
  returnTo=s.mode;editId=which;
  navigate('edit');$('#pp-name').focus();
}
function commit(){
  const name=$('#pp-name').value.trim().replace(/\s+/g,' '),n=Number($('#pp-sets').value),r=$('#pp-range').value.trim().replace(/[–—-]/g,'-').split('-').map(t=>t.trim());
  const d=draft(),items=entries().slice(),issue=m=>{$('#pp-form-error').textContent=m};
  if(!name)return issue('Введите название упражнения.');
  if(items.some((it,i)=>i!==editId&&norm(it[0])===norm(name)))return issue('Это упражнение уже есть в списке.');
  if(!Number.isInteger(n)||n<1||n>25)return issue('Укажите от 1 до 25 подходов.');
  if(r.length>2||!r.every(rep)||Number(r[0])>Number(r[1]))return issue('Укажите число или диапазон повторов, например 8–12.');
  const old=items[editId],same=old&&norm(old[0])===norm(name);
  const known=plan[s.day].find(e=>norm(e[0])===norm(name))||plan.flat().find(e=>norm(e[0])===norm(name));
  const item=[name,n,r.join('–'),...(same?old:known||[]).slice(3)];
  const beforeAbs=items.length>0&&norm(items[items.length-1][0])===norm(abs[0]);
  const pos=old?editId:items.length-(beforeAbs?1:0);
  const toUse=pairsFor(item);
  if(same&&d){
    if(d.rows[pos].slice(n).some(p=>p[1]))return issue('Сначала очистите повторы в подходах, которые хотите убрать.');
    d.rows[pos].slice(0,n).forEach((pair,j)=>toUse[j]=pair);
  }
  items.splice(pos,old?1:0,item);
  if(d){
    d.items=items;
    d.rows.splice(pos,old?1:0,toUse);
  }else current().items=items;
  s.at=pos;
  if(returnTo==='home'){
    message=old?'Упражнение обновлено':'Упражнение добавлено';
    navigate('home',true);
  }else navigate('exercise');
}
function validateFinish(){
  const d=draft();
  for(let i=0;i<d.rows.length;i++){
    for(let j=0;j<d.rows[i].length;j++){
      const [w,r]=d.rows[i][j];
      if((r.trim()&&!rep(r))||((w.trim()||r.trim())&&!weight(w))){
        s.at=i;navigate('exercise');
        const col=(!weight(w)?0:1);
        const el=$('[data-row="'+j+'"][data-col="'+col+'"]');el.setAttribute('aria-invalid','true');el.focus();
        $('.pp-warn').textContent=col===0?'Укажите вес в кг. Без отягощения введите 0.':'Укажите целое число повторов от 1 до 999.';
        return;
      }
    }
  }
  if(!sum(d.rows)){ $('.pp-warn').textContent='Запишите повторы хотя бы в одном подходе.';return }
  returnTo=s.mode;navigate('finish');
}
function archive(){
  if(!draft()||s.mode!=='finish')return;
  const d=draft(),page=current();
  const data=d.items.map((t,i)=>[t[0],t[5]||'',d.rows[i].filter(done).map(p=>[clean(p[0]),String(Number(p[1]))])]);
  page.history.unshift({time:Date.now(),data});
  page.items=d.items.map(it=>[it[0],it[1],it[2],'','',it[5]||'']);
  page.draft=null;
  s.at=0;message='Тренировка сохранена';navigate('home',true);
}
main.addEventListener('click',event=>{
  const b=event.target.closest('button[data-pp]');if(!b)return;
  const [a,value]=b.dataset.pp.split(':'),n=Number(value);
  if(drag||Date.now()<suppressUntil){event.preventDefault();return}

  if(a==='person'){s.who=n;s.at=0;navigate('home')}
  else if(a==='day'){s.day=n;s.at=0;navigate('home')}
  else if(a==='home'||a==='list')navigate(a);
  else if(a==='add'){begin();navigate('list')}
  else if(a==='open'){s.at=n;navigate('exercise')}
  else if(a==='back')navigate(returnTo);
  else if(a==='advice'){hint=!hint;render()}
  else if(a==='history'||a==='prior'){
    returnTo=s.mode;detail=a==='history'?n:current().history.findIndex(r=>r.time===prior(draft().items[s.at])?.time);
    if(detail>=0)navigate('record');
  }
  else if(a==='extra')edit(-1);
  else if(a==='modify')edit(n);
  else if(a==='tools'){
    toolsAt=toolsAt===n?-1:n;
    render();
    if(toolsAt>=0)$('[data-pos="'+n+'"]').scrollIntoView({block:'nearest'});
  }
  else if(a==='up'||a==='down')moveExercise(n,n+(a==='up'?-1:1),true);
  else if(a==='swap')edit(s.at);
  else if(a==='commit')commit();
  else if(a==='more'||a==='less'){
    const d=draft(),pairs=d.rows[s.at],last=pairs[pairs.length-1];
    if(a==='more'){
      if(pairs.length>=25){$('.pp-warn').textContent='В одном упражнении до 25 подходов.';return}
      pairs.push([last[0],'']);
    }else if(pairs.length>1){
      if(last[1].trim()){$('.pp-warn').textContent='Чтобы убрать последний подход, сначала очистите его повторы.';return}
      pairs.pop();
    }
    d.items[s.at][1]=pairs.length;save();render();
  }
  else if(a==='finish')validateFinish();
  else if(a==='save')archive();
});
main.addEventListener('input',event=>{
  const el=event.target;
  if(el.dataset.row===undefined)return;
  const i=Number(el.dataset.row),col=Number(el.dataset.col),p=draft().rows[s.at][i];
  p[col]=el.value;
  const invalid=el.value.trim()&&!(col===0?weight(el.value):rep(el.value));
  el.setAttribute('aria-invalid',invalid?'true':'false');
  $('[data-check="'+i+'"]').innerHTML=badge(i+1,done(p));
  $('.pp-warn').textContent='';save();
});
main.addEventListener('focusin',event=>{
  const el=event.target;
  if(el.matches('input[data-row]'))el.select();
});
main.addEventListener('keydown',event=>{
  if(event.key!=='Enter'||event.target.tagName!=='INPUT')return;
  event.preventDefault();
  if(s.mode==='edit'){commit();return}
  const fields=Array.from(main.querySelectorAll('input[data-row]'));
  const next=fields[fields.indexOf(event.target)+1];
  if(next)next.focus();else event.target.blur();
});

// The template and its active set rows always move as one unit.
function moveExercise(from,to,keepControls=false){
  const items=entries().slice();
  if(from<0||to<0||from>=items.length||to>=items.length)return;
  const shift=array=>array.splice(to,0,array.splice(from,1)[0]);
  shift(items);
  if(draft()){
    draft().items=items;
    shift(draft().rows);
  }else current().items=items;
  toolsAt=keepControls?to:-1;
  s.at=to;
  save();render();
  const moved=$('[data-pos="'+to+'"]');
  if(keepControls){
    moved.querySelector('.pp-grip').focus({preventScroll:true});
    moved.scrollIntoView({block:'nearest'});
  }
  document.getElementById('pp-status').textContent=items[to][0]+', место '+(to+1)+' из '+items.length;
}

let drag=null,suppressUntil=0;
function positionDrag(){
  const d=drag;
  if(!d?.active)return;
  const pos=d.rects[d.index],distance=d.y-d.initial+window.scrollY-d.scroll;
  const shift=Math.max(d.rects[0].top-pos.top,Math.min(distance,d.rects.at(-1).bottom-pos.bottom));
  // An exercise title can wrap. Compare its leading edge to each neighbor's midpoint.
  const top=pos.top+shift, bottom=pos.bottom+shift;
  let at=d.index;
  d.rects.forEach((rect,i)=>{
    const mid=rect.top+rect.height/2;
    if((i<d.index&&mid>=top)||(i>d.index&&mid<=bottom)){
      at=i<d.index?Math.min(at,i):Math.max(at,i);
    }
  });
  d.target=at;
  d.rows.forEach((row,i)=>{
    const dy=i===d.index?shift:(i>=at&&i<d.index?pos.height:(i<=at&&i>d.index?-pos.height:0));
    row.style.transform='translate3d(0,'+dy+'px,0)';
  });
}
function edgeScroll(){
  const d=drag;
  if(!d?.active)return;
  const margin=82;
  const by=d.y<margin?d.y-margin:Math.max(0,d.y-window.innerHeight+margin);
  if(by){
    window.scrollBy(0,Math.sign(by)*Math.min(14,Math.ceil(Math.abs(by)/5)));
    positionDrag();
  }
  d.frame=requestAnimationFrame(edgeScroll);
}
function stopDrag(cancel){
  if(!drag)return;
  const d=drag;drag=null;
  cancelAnimationFrame(d.frame);
  if(d.handle.hasPointerCapture(d.id))d.handle.releasePointerCapture(d.id);
  if(!d.active)return;
  suppressUntil=Date.now()+140;
  d.list.classList.remove('pp-dragging');
  d.rows.forEach(row=>{row.style.transform='';row.classList.remove('pp-floating')});
  if(!cancel&&d.target!==d.index)moveExercise(d.index,d.target);
}
main.addEventListener('pointerdown',e=>{
  const handle=e.target.closest('[data-grab]');
  if(!handle||!e.isPrimary||e.button!==0||drag)return;
  const list=handle.closest('.pp-order'),rows=Array.from(list.children);
  const index=Number(handle.dataset.grab);
  handle.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,index,target:index,initial:e.clientY,y:e.clientY,
    handle,list,rows,rects:rows.map(r=>r.getBoundingClientRect()),scroll:window.scrollY};
});
main.addEventListener('pointermove',e=>{
  const d=drag;
  if(!d||e.pointerId!==d.id)return;
  d.y=e.clientY;
  if(!d.active&&Math.abs(d.y-d.initial)>=5){
    d.active=true;d.list.classList.add('pp-dragging');
    d.rows[d.index].classList.add('pp-floating');
    d.frame=requestAnimationFrame(edgeScroll);
  }
  if(d.active){e.preventDefault();positionDrag()}
});
main.addEventListener('pointerup',e=>{
  if(e.pointerId!==drag?.id)return;
  drag.y=e.clientY;positionDrag();stopDrag(false);
});
for(const name of ['pointercancel','lostpointercapture']){
  main.addEventListener(name,e=>{if(e.pointerId===drag?.id)stopDrag(true)});
}
window.addEventListener('blur',()=>stopDrag(true));
window.addEventListener('keydown',e=>{if(e.key==='Escape')stopDrag(true)});
main.addEventListener('keydown',e=>{
  const h=e.target.closest('[data-grab]');
  if(!h||!['ArrowDown','ArrowUp'].includes(e.key))return;
  e.preventDefault();
  const from=Number(h.dataset.grab);
  moveExercise(from,from+(e.key==='ArrowDown'?1:-1),true);
});

apply(getState());
render();
const offline=document.getElementById('pp-offline');
if(location.protocol==='file:'){
  offline.textContent='Предпросмотр на устройстве. Для установки на iPhone откройте ссылку GitHub Pages.';
}else if('serviceWorker' in navigator){
  navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'})
    .then(()=>navigator.serviceWorker.ready)
    .then(()=>{offline.textContent='Готово к работе без интернета'})
    .catch(()=>{offline.textContent='Офлайн-режим недоступен. Обновите страницу при подключении к сети.'});
}else offline.textContent='Офлайн-режим недоступен в этом браузере.';
})();
