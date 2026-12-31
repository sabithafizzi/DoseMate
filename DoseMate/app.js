const $=id=>document.getElementById(id);
const settings=()=>JSON.parse(localStorage.getItem('settings')||'{}');
function saveSetting(k,v){const s=settings();s[k]=v;localStorage.setItem('settings',JSON.stringify(s))}
const en=()=>settings().lang==='en';
const T=(b,e)=>en()?e:b;
const bn=n=>en()?String(n):String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const tk=n=>'৳'+bn(Math.round(n).toLocaleString('en-IN'));
const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
let currentDate=new Date(),activeProfile='সবাই',activeFilter='সব',selected=null;
const medicines=()=>JSON.parse(localStorage.getItem('medicines')||'[]');
const logs=()=>JSON.parse(localStorage.getItem('doseLogs')||'{}');
const defaultProfiles=[
{name:'আব্বু',relation:'বাবা',age:'',avatar:'👴',color:'#063f3a'},
{name:'আম্মু',relation:'মা',age:'',avatar:'👵',color:'#f2b04e'},
{name:'আমি',relation:'আমি',age:'',avatar:'🧑',color:'#2563eb'}];
const profiles=()=>JSON.parse(localStorage.getItem('profiles')||JSON.stringify(defaultProfiles));
const saveProfiles=l=>localStorage.setItem('profiles',JSON.stringify(l));
const priceMemory=()=>JSON.parse(localStorage.getItem('priceMemory')||'{}');
function rememberPrice(name,dose,u,p){if(!p&&!u)return;const m=priceMemory();
m[(name+'|'+(dose||'')).toLowerCase()]={unitsPerStrip:u,pricePerStrip:p};
localStorage.setItem('priceMemory',JSON.stringify(m))}
const recallPrice=(name,dose)=>priceMemory()[(name+'|'+(dose||'')).toLowerCase()]||null;
function toast(msg,type){const el=document.createElement('div');
el.className='toast'+(type?' '+type:'');
el.innerHTML='<span>'+(type==='error'?'✕':type==='warn'?'⚠️':'✓')+'</span><span></span>';
el.lastChild.textContent=msg;$('toasts').appendChild(el);
setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),320)},3200)}
window.alert=m=>toast(m);
function confirmBox(msg){return new Promise(r=>{$('confirmText').textContent=msg;
$('confirmNo').textContent=T('না','No');$('confirmYes').textContent=T('হ্যাঁ','Yes');
$('confirmBg').style.display='grid';
$('confirmYes').onclick=()=>{$('confirmBg').style.display='none';r(true)};
$('confirmNo').onclick=()=>{$('confirmBg').style.display='none';r(false)}})}
const LANG={
appName:['DoseMate','DoseMate'],today:['আজ','Today'],
doseDone:['ডোজ সম্পন্ন','Doses done'],
organizerSub:['কোন বেলায় কোন ওষুধ · টিক তুলতে লং প্রেস করুন','Which medicine when · Long press to untick'],
medList:['📋 মেডিসিনের তালিকা','📋 Medicine list'],medListSub:['সব ওষুধ এক জায়গায়','All medicines in one place'],
analysisSub:['গত ৭ দিনের হিসাবপাতি','Last 7 days summary'],last7:['গত ৭ দিন','Last 7 days'],
complete:['সম্পূর্ণ','Complete'],partial:['আংশিক','Partial'],missed:['মিস','Missed'],
remaining:['বাকি','Remaining'],dotsNote:['· বিন্দু: সকাল, দুপুর, রাত','· Dots: morning, noon, night'],
monthCost:['💰 এই মাসে ওষুধ খাওয়া','💰 Taken this month'],
statTotal:['মোট ডোজ (৭ দিন)','Total doses (7 days)'],statTaken:['খাওয়া হয়েছে','Taken'],
statMissed:['মিস হয়েছে','Missed'],statMeds:['মোট ওষুধ চলছে','Medicines running'],
perPerson:['👨‍👩‍👧 কার কেমন চলছে','👨‍👩‍👧 How everyone is doing'],
reorderSub:['যেই ওষুধ শেষ হওয়ার পথে, স্লিপ প্রিন্ট করে ফার্মেসিতে পাঠান','Print a slip for medicines running low'],
settingsSub:['অ্যাপের সেটিংস','App settings'],general:['সাধারণ','General'],
darkDesc:['Dark Mode চালু/বন্ধ','Turn Dark Mode on/off'],
sound:['সাউন্ড','Sound'],appSound:['সাউন্ড','Sound'],
appSoundDesc:['প্রিন্টার আর বাটনের শব্দ','Printer and button sounds'],
notifSound:['নোটিফিকেশন সাউন্ড','Notification sound'],
notifSoundDesc:['Stethoscope এর হার্টবিট শব্দ','Stethoscope heartbeat sound'],
notifTest:['নোটিফিকেশন চালু করুন','Turn on notifications'],
medSettings:['ওষুধের সেটিংস','Medicine settings'],
lowStockDesc:['ওষুধ শেষ হওয়ার কয়দিন আগে Reorder এ আসবে','Days before running out it appears in Reorder'],
expiryDesc:['মেয়াদ শেষের সতর্কতা (শীঘ্রই আসছে)','Expiry warning (coming soon)'],
data:['ডাটা','Data'],['back'+'up']:['ব্যাকআপ নিন','Take backup'],
backupDesc:['সব ডাটা এক ফাইলে, WhatsApp এ নিজের কাছে রেখে দিন','All data in one file, keep it in your WhatsApp'],
restore:['ব্যাকআপ ফেরত আনুন','Restore backup'],
restoreDesc:['আগের ব্যাকআপ ফাইল থেকে ডাটা ফেরত','Bring data back from a backup file'],
database:['ওষুধের ডাটাবেস','Medicine database'],about:['সম্পর্কে','About'],
aboutDesc:['DoseMate • ভার্সন ১.০','DoseMate • Version 1.0'],
profile:['👤 প্রোফাইল','👤 Profile'],profileSub:['তৈরি করুন, মুছুন','Create and delete'],
newProfile:['👤 নতুন প্রোফাইল তৈরি করুন','👤 Create new profile'],name:['নাম','Name'],
relation:['সম্পর্ক','Relation'],age:['বয়স','Age'],icon:['আইকন','Icon'],color:['রঙ','Colour'],
createProfile:['প্রোফাইল তৈরি করুন','Create profile'],allProfiles:['সব প্রোফাইল','All profiles'],
back:['← ফিরে যান','← Go back'],addMed:['নতুন ওষুধ যোগ করুন','Add new medicine'],
medInfo:['💊 ওষুধের তথ্য','💊 Medicine details'],whoseMed:['কার ওষুধ? (প্রোফাইল)','Whose medicine? (Profile)'],
profileHint:['নতুন প্রোফাইল লাগলে নিচের + বাটন থেকে Create profile চাপুন','Need a new profile? Tap + then Create profile'],
medName:['ওষুধের নাম','Medicine name'],
nameHint:['নাম লিখলেই ডাটাবেস থেকে সাজেশন আসবে, ডোজ আর ধরন অটো বসে যাবে','Type a name for suggestions, dose and form fill in automatically'],
whenTake:['🕐 কখন খাবেন','🕐 When to take'],whichBela:['কোন কোন বেলায় খাবেন','Which times of day'],
instruction:['খাওয়ার নির্দেশ','Instruction'],startDate:['শুরুর তারিখ','Start date'],
howManyDays:['কয়দিন খাবেন','How many days'],
daysHint:['প্রতিদিনের ওষুধ হলে "কয়দিন" খালি রাখুন, তখন স্টক থেকে Reorder এর হিসাব হবে','For daily medicine leave days empty, Reorder will use stock'],
stockPrice:['📦 স্টক আর দাম','📦 Stock and price'],keepStock:['স্টক হিসাব রাখবেন?','Track stock?'],
strips:['পাতা','Strips'],totalPcs:['মোট পিস','Total pieces'],totalCost:['মোট খরচ','Total cost'],
doctor:['ডাক্তারের নাম','Doctor name'],note:['নোট','Note'],saveMed:['ওষুধ সেভ করুন','Save medicine']};
const RELATIONS=[['বাবা','Father'],['মা','Mother'],['আমি','Me'],['স্ত্রী','Wife'],['স্বামী','Husband'],
['ছেলে','Son'],['মেয়ে','Daughter'],['দাদা','Grandfather'],['দাদি','Grandmother'],
['নানা','Grandfather'],['নানি','Grandmother'],['অন্যান্য','Other']];
const relText=r=>{const f=RELATIONS.find(x=>x[0]===r);return f?(en()?f[1]:f[0]):r};
const INSTR={'খাবারের পরে':'After food','খাবারের আগে':'Before food','খালি পেটে':'Empty stomach','ঘুমানোর আগে':'Before sleep'};
const instrText=v=>en()?(INSTR[v]||v):v;
const BELA_NAME={'সকাল':['🌅 সকাল','🌅 Morning'],'দুপুর':['☀️ দুপুর','☀️ Noon'],
'বিকাল':['🌆 বিকাল','🌆 Afternoon'],'রাত':['🌙 রাত','🌙 Night']};
function applyLanguage(){
document.querySelectorAll('[data-i18n]').forEach(el=>{const p=LANG[el.dataset.i18n];
if(p)el.textContent=p[en()?1:0]});
document.title='DoseMate';
$('langSelect').value=en()?'en':'bn';
$('langLabel').textContent=en()?'English':'বাংলা';
$('search').placeholder=T('🔍 ওষুধের নাম, ডোজ বা ডাক্তারের নাম লিখে খুঁজুন...','🔍 Search by medicine, dose or doctor...');
$('profileName').placeholder=T('যেমন: আব্বু, আম্মু, দাদি','e.g. Dad, Mom, Grandma');
$('profileAge').placeholder=T('ঐচ্ছিক','Optional');
$('name').placeholder=T('নাম লিখুন, যেমন: nap','Type a name, e.g. nap');
$('days').placeholder=T('যেমন: ৭','e.g. 7');
$('strips').placeholder=T('যেমন: ২','e.g. 2');
$('unitsPerStrip').placeholder=T('যেমন: ১০','e.g. 10');
$('pricePerStrip').placeholder=T('এক পাতার দাম, যেমন: ১২০','Price per strip, e.g. 120');
$('doctor').placeholder=T('ঐচ্ছিক','Optional');$('note').placeholder=T('ঐচ্ছিক','Optional');
$('priceHint').textContent=T('দাম একবার বসালে পরেরবার একই ওষুধে অটো আসবে','Price is remembered for next time');
const rel=$('profileRelation'),cur=rel.value;
rel.innerHTML=RELATIONS.map(r=>`<option value="${r[0]}">${en()?r[1]:r[0]}</option>`).join('');
if(cur)rel.value=cur;
document.querySelectorAll('#instruction .opt').forEach(b=>b.textContent=instrText(b.dataset.val));
const low=$('lowStockDays'),lowVal=low.value;
low.innerHTML=[0,1,2,3,5,7].map(d=>`<option value="${d}">${
d===0?T('শেষের দিন','Last day'):bn(d)+' '+T('দিন আগে','days before')}</option>`).join('');
low.value=lowVal||settings().lowStockDays||1;
$('saveSlip').textContent=T('ছবি হিসেবে সেভ','Save as image');
$('printerMsg').textContent=T('ব্যক্তি বেছে বাটন চাপুন','Pick a person, press the button');
renderGreeting();makeTimes();}
function saveLanguage(v){saveSetting('lang',v);applyLanguage();
render();renderSettings();renderProfileList();fillProfileSelect();
toast(v==='en'?'Language set to English':'ভাষা বাংলা করা হয়েছে')}
function renderGreeting(){const h=new Date().getHours();
$('greeting').textContent=en()
?(h<12?'Good morning':h<18?'Good afternoon':'Good evening')+", here are today's doses"
:(h<12?'শুভ সকাল':h<18?'শুভ দুপুর':'শুভ রাত্রি')+', আজকের ডোজগুলো দেখুন'}
const tabViews=['homeView','analysisView','reorderView','settingsView'];
function showView(id){[...tabViews,'addView','profileView'].forEach(v=>
$(v).style.display=v===id?'block':'none');window.scrollTo(0,0)}
function openTab(i){showView(tabViews[i]);
if(i===0)render();if(i===1)renderAnalysis();if(i===2)renderReorder();if(i===3)renderSettings()}
function menuAction(w){setMenu(false);
if(w==='add'){fillProfileSelect();showView('addView')}
else{renderProfileList();showView('profileView')}}
function iconFor(form){const f=(form||'').toLowerCase();
if(f.includes('eye'))return'👁️';if(f.includes('ear'))return'👂';
if(f.includes('nasal'))return'👃';
if(f.includes('inhaler')||f.includes('rotacap')||f.includes('nebul'))return'🫁';
if(f.includes('injection')||f.includes('infusion'))return'💉';
if(f.includes('syrup')||f.includes('suspension')||f.includes('elixir'))return'🧴';
if(f.includes('drop'))return'💧';if(f.includes('spray'))return'💨';
if(f.includes('cream')||f.includes('ointment')||f.includes('gel')||f.includes('lotion'))return'🧴';
if(f.includes('patch'))return'🩹';
if(f.includes('powder')||f.includes('sachet')||f.includes('granule'))return'🥄';
if(f.includes('suppositor')||f.includes('pessary'))return'🔸';return'💊'}
function typeBn(form){const f=(form||'').toLowerCase();
if(f.includes('tablet'))return'ট্যাবলেট';if(f.includes('capsule'))return'ক্যাপসুল';
if(f.includes('syrup')||f.includes('suspension'))return'সিরাপ';
if(f.includes('injection')||f.includes('infusion'))return'ইনজেকশন';
if(f.includes('drop'))return'ড্রপ';if(f.includes('inhaler'))return'ইনহেলার';
if(f.includes('cream')||f.includes('ointment')||f.includes('gel'))return'ক্রিম';
return'অন্যান্য'}
const TYPE_EN={'ট্যাবলেট':'Tablet','ক্যাপসুল':'Capsule','সিরাপ':'Syrup','ইনজেকশন':'Injection',
'ড্রপ':'Drop','ইনহেলার':'Inhaler','ক্রিম':'Cream','অন্যান্য':'Other','সব':'All'};
const typeText=t=>en()?(TYPE_EN[t]||t):t;
const profileOf=n=>profiles().find(p=>p.name===n);
const colorOf=m=>{const p=profileOf(m.profile);return(p&&p.color)||'#063f3a'};
let selectedAvatar='👴',selectedProfileColor='#063f3a';
['👴','👵','🧑','👩','👨','👧','👦','👶','🧕','👳'].forEach((a,i)=>{
const b=document.createElement('button');
b.className='avatar'+(i===0?' active':'');b.textContent=a;
b.onclick=()=>{document.querySelectorAll('.avatar').forEach(x=>x.classList.remove('active'));
b.classList.add('active');selectedAvatar=a};$('avatars').appendChild(b)});
['#063f3a','#f2b04e','#2563eb','#e11d2e','#9333ea','#ec4899','#0f766e'].forEach((c,i)=>{
const b=document.createElement('button');
b.className='color'+(i===0?' active':'');b.style.background=c;
b.onclick=()=>{document.querySelectorAll('#profileColors .color').forEach(x=>x.classList.remove('active'));
b.classList.add('active');selectedProfileColor=c};$('profileColors').appendChild(b)});
function saveProfile(){const name=$('profileName').value.trim();
if(!name){toast(T('প্রোফাইলের নাম দিন','Enter a profile name'),'warn');return}
const list=profiles();
if(list.some(p=>p.name===name)){toast(T('এই নামে প্রোফাইল আগেই আছে','A profile with this name already exists'),'warn');return}
list.push({name,relation:$('profileRelation').value,age:$('profileAge').value,
avatar:selectedAvatar,color:selectedProfileColor});
saveProfiles(list);$('profileName').value='';$('profileAge').value='';
renderProfileList();toast(name+T(' এর প্রোফাইল তৈরি হয়েছে',' profile created'))}
async function deleteProfile(name){
const count=medicines().filter(m=>m.profile===name).length;
const ok=await confirmBox(count
?name+T(' এর ',' has ')+bn(count)+T('টা ওষুধ আছে। প্রোফাইল মুছলে ওষুধগুলা তালিকায় থেকে যাবে। মুছবেন?',' medicines. Deleting the profile keeps them in the list. Delete?')
:name+T(' এর প্রোফাইল মুছে ফেলবেন?',' profile will be deleted. Sure?'));
if(!ok)return;
saveProfiles(profiles().filter(p=>p.name!==name));
if(activeProfile===name)activeProfile='সবাই';
renderProfileList();toast(name+T(' এর প্রোফাইল মুছে ফেলা হয়েছে',' profile deleted'))}
function renderProfileList(){const list=profiles();
$('profileCount').textContent='('+bn(list.length)+T('জন',' people')+')';
$('profileList').innerHTML=list.length?list.map(p=>{
const count=medicines().filter(m=>m.profile===p.name).length;
return`<div class="profile-item">
<div class="profile-avatar" style="background:${p.color}22">${p.avatar}</div>
<div><b>${p.name}</b><p class="sub">${relText(p.relation)}${p.age?T(' • বয়স ',' • Age ')+bn(p.age):''} • ${bn(count)}${T('টা ওষুধ',' medicines')}</p></div>
<button class="del-btn" onclick="deleteProfile('${p.name}')">${T('মুছুন','Delete')}</button></div>`}).join('')
:'<div class="empty">'+T('কোনো প্রোফাইল নাই, উপরে থেকে তৈরি করুন','No profiles yet, create one above')+'</div>'}
function fillProfileSelect(){const list=profiles();
$('profile').innerHTML=list.length
?list.map(p=>`<option value="${p.name}">${p.avatar} ${p.name}</option>`).join('')
:'<option value="">'+T('আগে প্রোফাইল তৈরি করুন','Create a profile first')+'</option>'}
function dosesFor(date,profile){const result=[],now=new Date();
medicines().forEach((m,mi)=>{
if(profile&&profile!=='সবাই'&&m.profile!==profile)return;
const start=new Date((m.start||key(new Date()))+'T00:00:00');
const diff=Math.round((new Date(key(date)+'T00:00:00')-start)/86400000);
if(diff<0||(m.days&&diff>=+m.days))return;
const times=[...(m.times||['08:00'])].sort();
times.forEach((time,ti)=>{
const id=key(date)+'_'+mi+'_'+ti;
const lockAt=new Date(key(date)+'T'+time+':00');
if(ti<times.length-1){const[h,min]=times[ti+1].split(':').map(Number);lockAt.setHours(h,min,0,0)}
else{lockAt.setDate(lockAt.getDate()+1);
const[h,min]=times[0].split(':').map(Number);lockAt.setHours(h,min,0,0)}
const taken=!!logs()[id],locked=now>lockAt;
result.push({...m,time,id,taken,locked,missed:!taken&&locked})})});
return result.sort((a,b)=>a.time.localeCompare(b.time))}
let pressTimer=null,longPressed=false;
function doseClick(id,taken,missed){
if(longPressed){longPressed=false;return}
if(missed){toast(T('এই ডোজের সময় পার হয়ে গেছে, আর টিক দেওয়া যাবে না','This dose is locked, time has passed'),'error');return}
if(taken)return;
const all=logs();all[id]=true;
localStorage.setItem('doseLogs',JSON.stringify(all));render()}
function pressStart(id,taken,locked){longPressed=false;if(!taken)return;
pressTimer=setTimeout(()=>{longPressed=true;
if(locked){toast(T('সময় পার হয়ে গেছে, টিক আর তোলা যাবে না','Locked, tick cannot be removed'),'error');return}
const all=logs();delete all[id];
localStorage.setItem('doseLogs',JSON.stringify(all));
if(navigator.vibrate)navigator.vibrate(30);render()},600)}
function pressEnd(){clearTimeout(pressTimer)}
function changeDate(n){currentDate.setDate(currentDate.getDate()+n);render()}
function formatTime(t){let[h,m]=t.split(':').map(Number);
const ap=h>=12?'PM':'AM';h=h%12||12;
return bn(h)+':'+bn(String(m).padStart(2,'0'))+' '+ap}
const BELA=[
{name:'সকাল',en:'Morning',icon:'🌅',bg:'#fdf3e0',from:0,to:12},
{name:'দুপুর',en:'Noon',icon:'☀️',bg:'#e3efec',from:12,to:17},
{name:'বিকাল',en:'Afternoon',icon:'🌆',bg:'#ffe9d6',from:17,to:19},
{name:'রাত',en:'Night',icon:'🌙',bg:'#e9e5ff',from:19,to:24}];
function renderOrganizer(doses){
const isToday=key(currentDate)===key(new Date()),nowHour=new Date().getHours();
let html='';
BELA.forEach(b=>{
const list=doses.filter(d=>{const h=+d.time.split(':')[0];return h>=b.from&&h<b.to});
if(!list.length)return;
const done=list.filter(d=>d.taken).length;
const isNow=isToday&&nowHour>=b.from&&nowHour<b.to;
const times=[...new Set(list.map(d=>formatTime(d.time)))].join(', ');
html+=`<div class="bela ${isNow?'now':''}"><div class="bela-head">
<div class="bela-icon" style="background:${b.bg}">${b.icon}</div>
<div><b>${en()?b.en:b.name}</b><span>${times}</span></div>
${isNow?'<span class="now-tag">'+T('এখন','Now')+'</span>':''}
<span class="bela-count">${bn(done)}/${bn(list.length)}</span></div>
${list.map(m=>{const p=profileOf(m.profile);
const tc=(m.instruction==='খাবারের আগে'||m.instruction==='খালি পেটে')?'before'
:m.instruction==='খাবারের পরে'?'after':'other';
return`<div class="med ${m.taken?'done':''} ${m.missed?'missed':''}">
<div class="med-icon" style="background:${colorOf(m)}22">${m.icon||iconFor(m.form||m.type)}</div>
<div class="med-info"><span class="med-name">${m.name}</span>${m.dose?'<span class="sub"> '+m.dose+'</span>':''}
${m.missed?' <span class="miss-tag">'+T('মিস','Missed')+'</span>':''}
<p>${m.profile?(p?p.avatar+' ':'')+m.profile+' • ':''}${formatTime(m.time)}
${m.instruction?' <span class="tag '+tc+'">'+instrText(m.instruction)+'</span>':''}</p></div>
<button class="check ${m.taken?'done':''} ${m.missed?'missed':''}"
onclick="doseClick('${m.id}',${m.taken},${m.missed})"
onpointerdown="pressStart('${m.id}',${m.taken},${m.locked})"
onpointerup="pressEnd()" onpointerleave="pressEnd()">${m.missed?'✕':'✓'}</button></div>`}).join('')}
</div>`});
$('organizer').innerHTML=html||'<div class="empty">'+
T('এই দিনে কোনো ওষুধ নাই<br>নিচের + বাটনে চাপ দিয়ে ওষুধ যোগ করুন',
'No medicine this day<br>Tap the + button to add one')+'</div>'}
function render(){
const chips=[{name:'সবাই',avatar:'👨‍👩‍👧'},...profiles()];
$('profiles').innerHTML=chips.map(p=>
`<button class="profile ${p.name===activeProfile?'active':''}" onclick="activeProfile='${p.name}';render()">${p.avatar} ${p.name==='সবাই'?T('সবাই','Everyone'):p.name}</button>`).join('');
const isToday=key(currentDate)===key(new Date());
$('dateText').textContent=currentDate.toLocaleDateString(en()?'en-GB':'bn-BD',
{weekday:'long',day:'numeric',month:'long',year:'numeric'});
$('todayBadge').style.display=isToday?'inline-block':'none';
const doses=dosesFor(currentDate,activeProfile);
const taken=doses.filter(d=>d.taken).length,total=doses.length,left=total-taken;
const missed=doses.filter(d=>d.missed).length;
$('ringText').textContent=bn(taken)+'/'+bn(total);
$('ringBar').style.strokeDashoffset=total?352-352*taken/total:352;
$('takenPill').textContent=T('খাওয়া হয়েছে ','Taken ')+bn(taken);
$('missedPill').textContent=T('মিস ','Missed ')+bn(missed);
$('leftPill').textContent=T('বাকি ','Left ')+bn(left-missed);
const box=$('msgBox');
if(!total){box.className='msg';
$('msgTitle').textContent=T('কোনো ওষুধ নাই','No medicine');
$('msgText').textContent=T('নিচের + বাটনে চাপ দিয়ে ওষুধ যোগ করুন','Tap the + button to add medicine')}
else if(!left){box.className='msg ok';
$('msgTitle').textContent=T('✓ সব ডোজ ঠিক আছে!','✓ All doses done!');
$('msgText').textContent=T('এই দিনের সব ডোজ চিহ্নিত করা হয়েছে','Every dose this day is marked')}
else if(missed&&left===missed){box.className='msg';
$('msgTitle').textContent='✕ '+bn(missed)+T('টা ডোজ মিস হয়েছে',' doses missed');
$('msgText').textContent=T('সময় পার হয়ে যাওয়ায় আর টিক দেওয়া যাবে না','Locked, time has passed')}
else{box.className='msg';
$('msgTitle').textContent='⏰ '+bn(left-missed)+T('টা ডোজ বাকি আছে',' doses left');
$('msgText').textContent=T('খাওয়া হলে Day Organizer এ টিক দিন','Tick in Day Organizer after taking')}
renderOrganizer(doses);
$('allCount').textContent='('+bn(medicines().length)+T('টা','')+')';
const types=['সব','ট্যাবলেট','সিরাপ','ইনজেকশন'];
const icons={'সব':'','ট্যাবলেট':'💊 ','সিরাপ':'🧴 ','ইনজেকশন':'💉 '};
$('filters').innerHTML=types.map(t=>
`<button class="filter ${t===activeFilter?'active':''}" onclick="activeFilter='${t}';render()">${icons[t]}${typeText(t)}</button>`).join('');
const q=$('search').value.trim().toLowerCase();
const all=medicines()
.filter(m=>activeProfile==='সবাই'||m.profile===activeProfile)
.filter(m=>activeFilter==='সব'||m.type===activeFilter)
.filter(m=>!q||(m.name+' '+(m.dose||'')+' '+(m.generic||'')+' '+(m.doctor||'')).toLowerCase().includes(q));
$('allList').innerHTML=all.length?all.map(m=>{const p=profileOf(m.profile);
return`<div class="all-med">
<div class="all-icon" style="background:${colorOf(m)}22">${m.icon||iconFor(m.form||m.type)}</div>
<div style="flex:1;min-width:0"><b>${m.name}</b> ${m.dose?'<span class="sub">'+m.dose+'</span>':''}
<p class="sub">${m.profile?(p?p.avatar+' ':'')+m.profile+' • ':''}${[...(m.times||[])].sort().map(formatTime).join(', ')}${m.instruction?' • '+instrText(m.instruction):''}</p>
${m.generic?'<p class="sub">'+m.generic+(m.company?' • '+m.company:'')+'</p>':''}
${m.pricePerStrip?'<p class="sub">💰 '+T('পাতা ','Strip ')+tk(m.pricePerStrip)+(m.unitsPerStrip?' ('+bn(m.unitsPerStrip)+T(' পিস',' pcs')+')':'')+'</p>':''}
</div><span class="pill gray">${bn((m.times||[]).length)}${T(' বেলা','x daily')}</span></div>`}).join('')
:'<div class="empty" style="margin-top:14px">'+T('কোনো ওষুধ পাওয়া যায় নাই','No medicine found')+'</div>';
updateReorderBadge()}
function toggleCost(){const box=$('costDetails'),open=box.style.display==='none';
box.style.display=open?'block':'none';
$('costHint').textContent=open?T('বন্ধ করতে চাপুন ▴','Tap to close ▴'):T('বিস্তারিত দেখতে চাপুন ▾','Tap for details ▾')}
function monthlyCost(){const now=new Date();
const prefix=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0');
const allLogs=logs();
const perMed=medicines().map((m,mi)=>{let taken=0;
Object.keys(allLogs).forEach(id=>{const parts=id.split('_');
if(parts[0].startsWith(prefix)&&+parts[1]===mi)taken++});
const unitPrice=(m.pricePerStrip&&m.unitsPerStrip)?m.pricePerStrip/m.unitsPerStrip:0;
return{...m,taken,cost:taken*unitPrice,unitPrice}}).filter(m=>m.taken>0);
return{perMed,total:perMed.reduce((a,m)=>a+m.cost,0)}}
function renderAnalysis(){
let sumTaken=0,sumTotal=0,sumMissed=0,perfect=0,html='';
for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);
const dayDoses=dosesFor(d,'সবাই'),dayTaken=dayDoses.filter(x=>x.taken).length;
sumTaken+=dayTaken;sumTotal+=dayDoses.length;
sumMissed+=dayDoses.filter(x=>x.missed).length;
if(dayDoses.length&&dayTaken===dayDoses.length)perfect++;
const pct=dayDoses.length?dayTaken/dayDoses.length:0;
const fill=pct===1?'#063f3a':pct>0?'#f2b04e':'transparent';
const dots=BELA.filter(b=>b.name!=='বিকাল').map(b=>{
const list=dayDoses.filter(x=>{const h=+x.time.split(':')[0];
return b.name==='দুপুর'?(h>=12&&h<19):(h>=b.from&&h<b.to)});
if(!list.length)return'#d7e3de';
const done=list.filter(x=>x.taken).length;
if(done===list.length)return'#063f3a';
if(done>0)return'#f2b04e';
if(list.some(x=>x.missed))return'#e11d2e';return'#c3d2cc'});
html+=`<div class="hday ${i===0?'today':''}" onclick="currentDate=new Date('${key(d)}T00:00:00');goTab(0)">
<div class="hbar"><div class="hfill" style="height:${pct*100}%;background:${fill}"></div></div>
<div class="hdots">${dots.map(c=>`<span class="hdot" style="background:${c}"></span>`).join('')}</div>
<span class="hday-name">${i===0?T('আজ','Today'):d.toLocaleDateString(en()?'en-GB':'bn-BD',{weekday:'short'})}</span></div>`}
$('historyChart').innerHTML=html;
$('historyPercent').textContent=bn(sumTotal?Math.round(sumTaken/sumTotal*100):0)+'%';
$('historyTotal').textContent=bn(sumTaken)+' / '+bn(sumTotal)+T(' ডোজ',' doses');
$('perfectDays').textContent=bn(perfect)+T(' দিন সব ডোজ সম্পন্ন',' perfect days');
$('statTotal').textContent=bn(sumTotal);$('statTaken').textContent=bn(sumTaken);
$('statMissed').textContent=bn(sumMissed);$('statMeds').textContent=bn(medicines().length);
$('costHint').textContent=$('costDetails').style.display==='none'
?T('বিস্তারিত দেখতে চাপুন ▾','Tap for details ▾'):T('বন্ধ করতে চাপুন ▴','Tap to close ▴');
const{perMed,total}=monthlyCost();
$('costMonth').textContent=new Date().toLocaleDateString(en()?'en-GB':'bn-BD',{month:'long',year:'numeric'});
$('costTotal').textContent=tk(total);
$('costDetails').innerHTML=perMed.length?perMed.sort((a,b)=>b.cost-a.cost).map(m=>{
const p=profileOf(m.profile);
return`<div class="cost-row">
<div class="med-icon" style="background:${colorOf(m)}22">${m.icon||iconFor(m.form||m.type)}</div>
<div style="flex:1;min-width:0"><b>${m.name}</b> ${m.dose?'<span class="sub">'+m.dose+'</span>':''}
<p class="sub">${m.profile?(p?p.avatar+' ':'')+m.profile+' • ':''}${bn(m.taken)}${T('টা খাওয়া',' taken')}
${m.unitPrice?T(' • পিস ',' • each ')+tk(m.unitPrice):T(' • দাম দেওয়া নাই',' • no price')}</p></div>
<b>${m.unitPrice?tk(m.cost):'—'}</b></div>`}).join('')
:'<p class="sub" style="padding:10px 0">'+T('এই মাসে এখনো কোনো ডোজে টিক দেওয়া হয় নাই','No doses ticked this month yet')+'</p>';
$('personStats').innerHTML=profiles().map(p=>{let t=0,tot=0;
for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);
const list=dosesFor(d,p.name);tot+=list.length;t+=list.filter(x=>x.taken).length}
const pct=tot?Math.round(t/tot*100):0;
return`<div class="person-row">
<div class="profile-avatar" style="background:${p.color}22;width:44px;height:44px;font-size:22px">${p.avatar}</div>
<div style="min-width:64px"><b>${p.name}</b><p class="sub">${bn(t)}/${bn(tot)}${T(' ডোজ',' doses')}</p></div>
<div class="person-bar"><i style="width:${pct}%;background:${p.color}"></i></div>
<b>${bn(pct)}%</b></div>`}).join('')
||'<p class="sub">'+T('কোনো প্রোফাইল নাই','No profiles')+'</p>'}
const takenCount=mi=>Object.keys(logs()).filter(id=>+id.split('_')[1]===mi).length;
function reorderItems(){
const today=new Date(key(new Date())+'T00:00:00');
const alertDays=settings().lowStockDays??1,items=[];
medicines().forEach((m,mi)=>{
const start=new Date((m.start||key(new Date()))+'T00:00:00');
const perDay=(m.times||['08:00']).length,units=+m.unitsPerStrip||1;
const price=+m.pricePerStrip||0,bought=+m.stock||0,taken=takenCount(mi);
let endDate=null,needUnits=0;
if(m.days){const totalNeed=+m.days*perDay;
endDate=new Date(start);endDate.setDate(endDate.getDate()+(+m.days)-1);
needUnits=Math.max(0,totalNeed-bought);
if(bought){const stockEnd=new Date(start);
stockEnd.setDate(stockEnd.getDate()+Math.ceil(bought/perDay)-1);
if(stockEnd<endDate)endDate=stockEnd}}
else if(bought){const left=bought-taken;
const daysLeftStock=Math.ceil(Math.max(0,left)/perDay);
endDate=new Date(today);endDate.setDate(endDate.getDate()+Math.max(0,daysLeftStock-1));
needUnits=perDay*30-Math.max(0,left);
if(needUnits<units)needUnits=units}
if(!endDate||needUnits<=0)return;
const daysLeft=Math.round((endDate-today)/86400000);
if(daysLeft<=alertDays)items.push({...m,mi,endDate,daysLeft,needUnits,
stripsNeeded:Math.max(1,Math.ceil(needUnits/units)),
unitsPerStrip:units,pricePerStrip:price,
reason:daysLeft<0?T('শেষ হয়ে গেছে','Finished')
:daysLeft===0?T('আজই শেষ','Ends today')
:daysLeft===1?T('কাল শেষ','Ends tomorrow')
:bn(daysLeft)+T(' দিন পর শেষ',' days left')})});
return items.sort((a,b)=>a.daysLeft-b.daysLeft)}
function updateReorderBadge(){const n=reorderItems().length,b=$('reorderBadge');
b.style.display=n?'block':'none';b.textContent=bn(n)}
let reorderPatients=[],curPatient=0,pickItems=[];
let slipReady=false,slipBusy=false,slipLines=[],slipInfo='',slipWho='',slipPicked=false,slipDedicate=false;
function renderReorder(){const items=reorderItems();updateReorderBadge();
const grouped={};
items.forEach(m=>{(grouped[m.profile||'অজানা']=grouped[m.profile||'অজানা']||[]).push(m)});
reorderPatients=Object.keys(grouped).map(name=>({name,
avatar:(profileOf(name)||{}).avatar||'👤',
items:grouped[name].map(m=>({...m,q:m.stripsNeeded,on:true}))}));
if(curPatient>=reorderPatients.length)curPatient=0;
pickItems=reorderPatients.length?reorderPatients[curPatient].items:[];
slipPicked=false;$('printBtn').disabled=false;
drawPrinter()}
const slipTotal=()=>pickItems.filter(x=>x.on).reduce((a,x)=>a+x.q*x.pricePerStrip,0);
function drawPrinter(){
$('whoGrid').innerHTML='<b>'+T('কার ওষুধ কম?','Whose medicine is low?')+'</b>'+
(reorderPatients.length
?reorderPatients.map((x,i)=>`<button class="who-btn" aria-pressed="${slipPicked&&i===curPatient}" onclick="pickPatient(${i})">
${x.avatar} ${x.name}<small>${bn(x.items.length)}${T('টি ওষুধ কম',' low')}</small></button>`).join('')
:'<p class="sub">'+T('✅ কোনো ওষুধ কম নেই, শেষ হওয়ার আগের দিন এখানে আসবে','✅ Nothing low, items appear before running out')+'</p>');
$('pickList').innerHTML=pickItems.length
?'<b>'+T('শেষ হওয়া ওষুধ','Running low')+'</b>'+pickItems.map((x,i)=>`
<div class="pick-item">
<input type="checkbox" ${x.on?'checked':''} onchange="togglePick(${i},this.checked)">
<span><b>${x.name}</b> ${x.dose||''}
<small>${T('আরো ','Need ')+bn(x.needUnits)+T('টা লাগবে',' more')} • ${x.reason} • ${T('পাতা ','strip ')+tk(x.pricePerStrip)}</small></span>
<button onclick="changeQty(${i},-1)">−</button>
<span>${bn(x.q)}${T(' পাতা',' strips')}</span>
<button onclick="changeQty(${i},1)">+</button></div>`).join('')
+`<b>${T('মোট: ','Total: ')}${tk(slipTotal())}</b>`:''}
function pickPatient(i){if(slipBusy)return;curPatient=i;slipPicked=true;
pickItems=reorderPatients[i].items;slipReady=false;
$('feed').className='feed';$('paper').innerHTML='';
$('saveSlip').hidden=true;$('shot').hidden=true;$('printBtn').disabled=false;
$('printerMsg').textContent=reorderPatients[i].name+T(': বাটন চাপুন',': press the button');
drawPrinter()}
function togglePick(i,on){if(!slipBusy){pickItems[i].on=on;drawPrinter()}}
function changeQty(i,d){if(slipBusy)return;
pickItems[i].q=Math.max(1,pickItems[i].q+d);drawPrinter()}
let audioCtx;
function audio(){audioCtx=audioCtx||new(window.AudioContext||window.webkitAudioContext)();
audioCtx.resume();return audioCtx}
function noise(t,freq,vol,dur){const c=audio(),len=Math.ceil(c.sampleRate*dur);
const buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0);
for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/(len*.18));
const n=c.createBufferSource(),h=c.createBiquadFilter(),g=c.createGain();
n.buffer=buf;h.type='bandpass';h.frequency.value=freq;h.Q.value=.8;g.gain.value=vol;
n.connect(h).connect(g).connect(c.destination);n.start(c.currentTime+t)}
function keySound(){if(!(settings().sound??true))return;
try{const v=.8+Math.random()*.4;
noise(0,4400,1.3*v,.03);noise(.004,1500,.9*v,.05);noise(.012,220,1.6*v,.07)}catch(e){}}
function bell(){if(!(settings().sound??true))return;
try{const c=audio(),t=c.currentTime;
[2100,4230].forEach((f,i)=>{const o=c.createOscillator(),g=c.createGain();
o.frequency.value=f;g.gain.setValueAtTime(i?.05:.18,t);
g.gain.exponentialRampToValueAtTime(.001,t+.7);
o.connect(g).connect(c.destination);o.start(t);o.stop(t+.7)})}catch(e){}}
function carriage(){if(!(settings().sound??true))return;
try{for(let i=0;i<9;i++)noise(i*.028,2600+i*120,.5,.02);
noise(.27,300,1.8,.09)}catch(e){}}
function rip(){if(!(settings().sound??true))return;
try{const c=audio();
const buf=c.createBuffer(1,c.sampleRate*.3,c.sampleRate),d=buf.getChannelData(0);
for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)*(i%300<200?1:.3);
const s=c.createBufferSource(),h=c.createBiquadFilter();
h.type='highpass';h.frequency.value=1500;s.buffer=buf;
s.connect(h).connect(c.destination);s.start()}catch(e){}}
function heartbeat(){try{const c=audio();
[[0,.9,58],[.22,.55,48],[.85,.9,58],[1.07,.55,48]].forEach(([t,vol,freq])=>{
const o=c.createOscillator(),g=c.createGain(),f=c.createBiquadFilter();
o.type='sine';
o.frequency.setValueAtTime(freq*1.6,c.currentTime+t);
o.frequency.exponentialRampToValueAtTime(freq,c.currentTime+t+.12);
f.type='lowpass';f.frequency.value=220;
g.gain.setValueAtTime(0,c.currentTime+t);
g.gain.linearRampToValueAtTime(vol,c.currentTime+t+.02);
g.gain.exponentialRampToValueAtTime(.001,c.currentTime+t+.18);
o.connect(f);f.connect(g).connect(c.destination);
o.start(c.currentTime+t);o.stop(c.currentTime+t+.2)});
if(navigator.vibrate)navigator.vibrate([60,140,40,480,60,140,40])}catch(e){}}
function beep(){
if(!(settings().sound??true))return;
const ac2=audio();
[0,.45].forEach(t=>{
const o=ac2.createOscillator(),g=ac2.createGain(),n=ac2.currentTime+t;
o.frequency.value=880;
g.gain.setValueAtTime(.2,n);
g.gain.exponentialRampToValueAtTime(.001,n+.16);
o.connect(g).connect(ac2.destination);
o.start(n);o.stop(n+.17)})}
const notifAudio=new Audio('sounds/notification.mp3');
notifAudio.preload='auto';
function playNotifSound(){
if(!(settings().notifSound??true))return;
notifAudio.currentTime=0;
notifAudio.play().catch(()=>heartbeat())}
function toggleSound(which){const on=!(settings()[which]??true);
saveSetting(which,on);renderSettings();
if(on&&which==='notifSound')playNotifSound()}
async function testNotification(){
if(!('Notification'in window)){
toast(T('এই ব্রাউজারে নোটিফিকেশন চলবে না','Notifications not supported here'),'error');
playNotifSound();return}
const perm=await Notification.requestPermission();renderSettings();
if(perm!=='granted'){
toast(T('নোটিফিকেশনের অনুমতি দেওয়া হয় নাই, সেটিংস থেকে চালু করুন',
'Notification permission not granted, enable it from settings'),'warn');
playNotifSound();return}
notify('💊 DoseMate',
T('নোটিফিকেশন চালু হয়েছে, বেলায় বেলায় মনে করিয়ে দিবো',
'Notifications on, we will remind you at dose times'))}
function notify(title,body){
playNotifSound();
toast(title+' — '+body);
if('Notification'in window&&Notification.permission==='granted'){
try{new Notification(title,{body,icon:'icon.png'})}catch(e){}}}
const notified=JSON.parse(localStorage.getItem('notified')||'{}');
function checkDoseNotifications(){const now=new Date();
const hhmm=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
dosesFor(now,'সবাই').filter(d=>d.time===hhmm&&!d.taken&&!notified[d.id])
.forEach(d=>{notified[d.id]=true;
localStorage.setItem('notified',JSON.stringify(notified));
notify(T('💊 ওষুধের সময় হয়েছে','💊 Medicine time'),
(d.profile?d.profile+T(' এর ',' — '):'')+d.name+(d.dose?' '+d.dose:'')
+(d.instruction?' • '+instrText(d.instruction):''))})}
setInterval(checkDoseNotifications,20000);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function typeSlip(){
const paper=$('paper'),feed=$('feed');
const walker=document.createTreeWalker(paper,NodeFilter.SHOW_TEXT),nodes=[];
while(walker.nextNode())
if(!walker.currentNode.parentNode.closest('.stamp,.logo'))nodes.push(walker.currentNode);
const jobs=nodes.map(n=>{const box=document.createElement('span');
const text=n.data;n.replaceWith(box);return[box,text]});
const seg=new Intl.Segmenter('bn');
const head=document.createElement('div');head.className='head-pin';feed.append(head);
for(const[box,text]of jobs){
for(const{segment}of seg.segment(text)){
const ch=document.createElement('span');ch.textContent=segment;
ch.style.opacity=.7+Math.random()*.3;box.append(ch);
const a=ch.getBoundingClientRect(),o=feed.getBoundingClientRect();
head.style.transform=`translate(${a.right-o.left-4}px,${a.bottom-o.top}px)`;
head.scrollIntoView({block:'center'});
if(segment.trim()){keySound();head.innerHTML='<i></i>';
if(navigator.vibrate)navigator.vibrate(8)}
await wait(Math.random()<.08?230:60+Math.random()*50)}
if(box.parentNode.matches('h2,p,.prow>span,.prow>b')){
bell();await wait(120);carriage();await wait(360)}}
head.remove()}
$('printBtn').onclick=()=>{
if(!slipPicked){
slipDedicate=true;
slipWho='নাবিলা';slipInfo='উৎসর্গ';
const lines=['প্রিয় নাবিলা,','',
'DoseMate-এর শুরুটা হয়েছিল তোমাকে ঘিরেই।',
'তোমার ওষুধ খাওয়ার সময় যেন কখনো মিস না হয়,',
'প্রতিটি ডোজের খেয়াল যেন ঠিকভাবে রাখা যায়,',
'সেই ছোট্ট চিন্তা আর তোমার প্রতি ভালোবাসা থেকেই এর জন্ম।','',
'আজ হয়তো এটি পরিবারের সবার কাজে আসবে,',
'হয়তো আরও অনেকের যত্নের সঙ্গী হবে।',
'তবুও এর গল্পের প্রথম পাতায়,',
'প্রথম মানুষ হিসেবে থেকে যাবে তুমি।','',
'কারণ, DoseMate শুধু একটি অ্যাপ নয়,',
'এটি তোমার প্রতি আমার ভালোবাসা ও যত্নের এক ছোট্ট প্রকাশ।','',
'— তোমারই'];
slipLines=lines.map(l=>[l,'']);
const paper=$('paper'),msg=$('printerMsg');
paper.innerHTML=`<div class="logo">✚</div><p class="c"><b>MEDI-POST</b></p>
<h2>উৎসর্গ</h2><hr class="dbl">`+
lines.map(l=>`<p style="font-size:13.5px;line-height:1.55;margin:3px 0">${l||'&nbsp;'}</p>`).join('')+
`<div class="stamp">ভালোবাসা</div>`;
slipBusy=true;$('printBtn').disabled=true;
$('saveSlip').hidden=true;$('shot').hidden=true;
const feed=$('feed');feed.className='feed';paper.getBoundingClientRect();
feed.classList.add('print');$('printer').classList.add('busy');
msg.textContent=T('টাইপ হচ্ছে…','Typing…');
paper.querySelector('.stamp').style.visibility='hidden';
typeSlip().then(()=>{paper.querySelector('.stamp').style.visibility='';
bell();slipReady=true;$('printer').classList.remove('busy');
$('saveSlip').hidden=false;
msg.textContent=T('কাগজে চেপে ছিঁড়ুন','Tap the paper to tear')});
return}
slipDedicate=false;
const list=pickItems.filter(x=>x.on),msg=$('printerMsg');
if(!list.length){msg.textContent=T('অন্তত একটা বাছুন','Pick at least one');return}
slipLines=list.map(x=>[`${x.name} ${x.dose||''} (${bn(x.q)} ${T('পাতা','strips')} × ${bn(x.pricePerStrip)})`,
tk(x.q*x.pricePerStrip)]);
slipLines.push(['TOTAL',tk(slipTotal())]);
slipInfo='No. '+bn(1000+Math.floor(Math.random()*9000))+' • '+
new Date().toLocaleString('en-GB',{dateStyle:'medium',timeStyle:'short'});
slipWho=reorderPatients[curPatient].name;
const paper=$('paper');
paper.innerHTML=`<div class="logo">✚</div><p class="c"><b>MEDI-POST</b></p>
<h2>REFILL SLIP</h2><p class="c">${slipInfo}</p><hr class="dbl">
<p>Patient: ${slipWho}</p><hr>
<div class="prow head"><span>MEDICINE</span><span>PRICE</span></div>`+
slipLines.map((l,i)=>`<div class="prow${i===slipLines.length-1?' sum':''}"><b>${l[0]}</b><i></i><span>${l[1]}</span></div>`).join('')+
`<p>Items: ${bn(list.length)}</p><div class="stamp">ORDER NOW</div>
<p class="c">Please check strength before buying.<br>Thank you</p>`;
slipBusy=true;$('printBtn').disabled=true;
$('saveSlip').hidden=true;$('shot').hidden=true;
const feed=$('feed');feed.className='feed';paper.getBoundingClientRect();
feed.classList.add('print');$('printer').classList.add('busy');
msg.textContent=T('টাইপ হচ্ছে…','Typing…');
paper.querySelector('.stamp').style.visibility='hidden';
typeSlip().then(()=>{paper.querySelector('.stamp').style.visibility='';
bell();slipReady=true;$('printer').classList.remove('busy');
$('saveSlip').hidden=false;
msg.textContent=T('কাগজে চেপে ছিঁড়ুন','Tap the paper to tear')})};
$('paper').onclick=()=>{if(!slipReady)return;
slipReady=false;rip();$('feed').classList.add('torn');
$('printerMsg').textContent=slipDedicate?'💌 নাবিলার জন্য':T('মোট ','Total ')+tk(slipTotal());
setTimeout(()=>{$('feed').className='feed';slipBusy=false;
$('printBtn').disabled=false},900)};
$('saveSlip').onclick=async()=>{
await document.fonts.load("20px 'Latterpress'");
const c=document.createElement('canvas'),h=290+slipLines.length*44;
c.width=600;c.height=h;const g=c.getContext('2d');
g.fillStyle='#f6edd4';g.fillRect(0,0,600,h);
g.strokeStyle='#a8281c';g.lineWidth=4;g.strokeRect(14,14,572,h-28);
g.fillStyle='#3a2f20';g.textAlign='center';
g.font="34px 'Special Elite','Latterpress',serif";
g.fillText(slipDedicate?'✚ উৎসর্গ':'✚ REFILL SLIP',300,60);
g.font="20px 'Special Elite','Latterpress',serif";
g.fillText(slipInfo,300,95);g.fillText('Patient: '+slipWho,300,122,520);
g.font=(slipDedicate?"19px":"24px")+" 'Special Elite','Latterpress',serif";
slipLines.forEach((l,i)=>{const y=180+i*44;
if(i===slipLines.length-1&&!slipDedicate)g.fillRect(40,y-32,520,2);
g.textAlign='left';g.fillText(l[0],40,y,slipDedicate?520:390);
g.textAlign='right';g.fillText(l[1],560,y)});
g.textAlign='center';g.font='18px serif';
g.fillText(slipDedicate?'— তোমারই':'Please check strength before buying.',300,h-45);
const blob=await new Promise(r=>c.toBlob(r));
try{const a=document.createElement('a');
a.href=URL.createObjectURL(blob);a.download=slipDedicate?'utsargo-nabila.png':'reorder-slip.png';a.click()}
catch(e){const shot=$('shot');shot.src=c.toDataURL();shot.hidden=false;
$('printerMsg').textContent=T('ছবিটা চেপে ধরে সেভ করুন','Long press the image to save')}};
function renderSettings(){
$('darkSwitch').classList.toggle('on',!!settings().dark);
$('soundSwitch').classList.toggle('on',settings().sound??true);
$('notifSoundSwitch').classList.toggle('on',settings().notifSound??true);
$('notifStatus').textContent=
!('Notification'in window)?T('এই ডিভাইসে চলবে না','Not supported on this device')
:Notification.permission==='granted'?T('চালু আছে, চাপ দিলে টেস্ট হবে','On, tap to test')
:Notification.permission==='denied'?T('বন্ধ করা আছে, ফোনের সেটিংস থেকে অনুমতি দিন','Blocked, allow it from phone settings')
:T('চাপ দিয়ে অনুমতি দিন','Tap to allow');
$('dbStatus').textContent=allBrands.length
?bn(allBrands.length)+T('টা ওষুধ সেভ আছে, আবার ডাউনলোড করতে চাপুন',' medicines saved, tap to download again')
:T('ডাউনলোড করা নাই, চাপ দিয়ে ডাউনলোড করুন','Not downloaded, tap to download');
applyLanguage()}
function toggleDark(){const dark=!settings().dark;
saveSetting('dark',dark);document.body.classList.toggle('dark',dark);renderSettings()}
function saveLowStockDays(v){saveSetting('lowStockDays',+v);
updateReorderBadge();toast(T('Low Stock Alert সেভ হয়েছে','Low stock alert saved'))}
function downloadFile(name,content,type){const a=document.createElement('a');
a.href=URL.createObjectURL(new Blob([content],{type}));
a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
function downloadBackup(){
const data={app:'dosemate',version:1,date:new Date().toISOString(),
medicines:medicines(),profiles:profiles(),doseLogs:logs(),
priceMemory:priceMemory(),settings:settings()};
downloadFile('dosemate-backup-'+key(new Date())+'.json',
JSON.stringify(data,null,2),'application/json');
toast(T('ব্যাকআপ ফাইল ডাউনলোড হয়েছে। WhatsApp এ নিজের কাছে পাঠিয়ে রেখে দিন।',
'Backup downloaded. Send it to yourself on WhatsApp to keep it safe.'))}
function restoreBackup(input){const file=input.files[0];if(!file)return;
file.text().then(async text=>{const data=JSON.parse(text);
if(data.app!=='dosemate')throw new Error('bad');
if(!await confirmBox(T('ব্যাকআপ ফেরত আনলে এখনকার ডাটা বদলে যাবে। চালিয়ে যাবেন?',
'Restoring will replace current data. Continue?')))return;
localStorage.setItem('medicines',JSON.stringify(data.medicines||[]));
localStorage.setItem('profiles',JSON.stringify(data.profiles||[]));
localStorage.setItem('doseLogs',JSON.stringify(data.doseLogs||{}));
localStorage.setItem('priceMemory',JSON.stringify(data.priceMemory||{}));
localStorage.setItem('settings',JSON.stringify(data.settings||{}));
applySettings();render();renderSettings();
toast(T('ব্যাকআপ ফেরত আনা হয়েছে','Backup restored'))})
.catch(()=>toast(T('এই ফাইলটা ব্যাকআপ ফাইল মনে হচ্ছে না','This does not look like a backup file'),'error'));
input.value=''}
function applySettings(){
document.body.classList.toggle('dark',!!settings().dark);applyLanguage()}
function showDbPopup(title,text){
$('dbPopupTitle').textContent=title;$('dbPopupText').textContent=text;
const btn=$('dbDownloadBtn');btn.disabled=false;
btn.textContent=T('ডাউনলোড করুন (প্রায় ৪ MB)','Download (about 4 MB)');
btn.onclick=downloadDatabase;
$('dbLaterBtn').style.display='block';
$('dbLaterBtn').textContent=T('পরে করবো','Later');
$('dbProgress').style.display='none';$('dbProgressText').style.display='none';
$('dbPopup').style.display='grid'}
function redownloadDatabase(){
showDbPopup(T('ওষুধের ডাটাবেস ডাউনলোড করুন','Download medicine database'),
T('আবার ডাউনলোড করলে আগেরটা বদলে নতুনটা বসবে।','Downloading again replaces the old database.'))}
let db=null,allBrands=[];
function openDB(){return new Promise((resolve,reject)=>{
const req=indexedDB.open('medicineDB',2);
req.onupgradeneeded=()=>{const d=req.result;
if(!d.objectStoreNames.contains('brands'))d.createObjectStore('brands',{keyPath:'id',autoIncrement:true});
if(!d.objectStoreNames.contains('files'))d.createObjectStore('files',{keyPath:'name'})};
req.onsuccess=()=>{db=req.result;resolve()};
req.onerror=()=>reject(req.error)})}
function loadBrands(){return new Promise(resolve=>{
const req=db.transaction('brands').objectStore('brands').getAll();
req.onsuccess=()=>{allBrands=req.result||[];resolve()};
req.onerror=()=>resolve()})}
function saveBrands(list){return new Promise((resolve,reject)=>{
const tx=db.transaction('brands','readwrite'),store=tx.objectStore('brands');
store.clear();list.forEach(item=>store.add(item));
tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)})}
function saveFileData(name,rows){return new Promise((resolve,reject)=>{
const tx=db.transaction('files','readwrite');
tx.objectStore('files').put({name,rows});
tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)})}
function parseCSV(text){const rows=[];let row=[],cell='',inQuote=false;
for(let i=0;i<text.length;i++){const c=text[i],next=text[i+1];
if(inQuote){if(c==='"'&&next==='"'){cell+='"';i++}
else if(c==='"')inQuote=false;else cell+=c}
else{if(c==='"')inQuote=true;
else if(c===','){row.push(cell.trim());cell=''}
else if(c==='\n'){row.push(cell.trim());rows.push(row);row=[];cell=''}
else if(c!=='\r')cell+=c}}
if(cell||row.length){row.push(cell.trim());rows.push(row)}
return rows.filter(r=>r.some(x=>x))}
function brandsFromRows(rows){
const head=rows[0].map(h=>h.toLowerCase());
const find=(...names)=>head.findIndex(h=>names.some(n=>h.includes(n)));
const iBrand=find('brand'),iGeneric=find('generic'),iForm=find('dosage','form'),
iStrength=find('strength'),iCompany=find('manufacturer','company'),
iPack=find('package','price','container');
return rows.slice(1).filter(r=>r[iBrand]).map(r=>({
name:r[iBrand],form:iForm>=0?r[iForm]:'',
generic:iGeneric>=0?r[iGeneric]:'',strength:r[iStrength]||'',
company:iCompany>=0?r[iCompany]:'',pack:iPack>=0?r[iPack]:''}))}
const DB_VERSION=1;
const DB_FILES=['brand','generic','dosage-form','drug-class','indication','manufacturer'];
function closeDbPopup(){$('dbPopup').style.display='none'}
function setProgress(pct,text){
$('dbProgress').style.display='block';$('dbProgressText').style.display='block';
$('dbProgressBar').style.width=pct+'%';$('dbProgressText').textContent=text}
async function downloadDatabase(){
const btn=$('dbDownloadBtn');
btn.disabled=true;btn.textContent=T('ডাউনলোড হচ্ছে...','Downloading...');
$('dbLaterBtn').style.display='none';
try{
for(let i=0;i<DB_FILES.length;i++){const name=DB_FILES[i];
setProgress(Math.round(i/DB_FILES.length*100),
name+'.csv '+T('নামতেছে','downloading')+' ('+bn(i+1)+'/'+bn(DB_FILES.length)+')');
const res=await fetch('data/'+name+'.csv');
if(!res.ok)throw new Error(name);
const rows=parseCSV(await res.text());
if(name==='brand'){allBrands=brandsFromRows(rows);await saveBrands(allBrands)}
else await saveFileData(name,rows)}
localStorage.setItem('dbVersion',DB_VERSION);
setProgress(100,T('সব ডাউনলোড শেষ ✓','Download complete ✓'));
$('dbPopupTitle').textContent=T('ডাটাবেস তৈরি ✓','Database ready ✓');
$('dbPopupText').textContent=T('এখন নেট ছাড়াও ওষুধ খোঁজা যাবে।','Medicine search now works offline.');
btn.disabled=false;btn.textContent=T('ঠিক আছে','OK');btn.onclick=closeDbPopup;
renderSettings()}
catch(err){
setProgress(0,T('ডাউনলোড হয় নাই, নেট চেক করে আবার চেষ্টা করুন','Download failed, check connection and retry'));
btn.disabled=false;btn.textContent=T('আবার চেষ্টা করুন','Try again');
$('dbLaterBtn').style.display='block'}}
(async()=>{await openDB();await loadBrands();
if(+localStorage.getItem('dbVersion')!==DB_VERSION)
showDbPopup(T('ওষুধের ডাটাবেস ডাউনলোড করুন','Download medicine database'),
T('২১,৭১৪টা ওষুধের তথ্য ফোনে সেভ হয়ে যাবে। একবার ডাউনলোড করলেই এরপর নেট ছাড়াও চলবে।',
'Medicine data will be saved on your phone. After one download it works offline.'))})();
const nameInput=$('name'),sugBox=$('suggestions');
nameInput.addEventListener('input',()=>{
selected=null;$('selectedMed').style.display='none';
const q=nameInput.value.trim().toLowerCase();
if(q.length<2||!allBrands.length){sugBox.style.display='none';return}
const starts=[],contains=[];
for(const m of allBrands){const n=m.name.toLowerCase();
if(n.startsWith(q))starts.push(m);
else if(n.includes(q))contains.push(m);
if(starts.length>=30)break}
const results=[...starts,...contains].slice(0,12);
if(!results.length){sugBox.style.display='none';return}
sugBox.innerHTML=results.map(m=>`
<button class="sug" onclick="pickMedicine(${allBrands.indexOf(m)})">
<span class="sug-icon">${iconFor(m.form)}</span>
<span class="sug-info"><b>${m.name}</b>
<span>${[m.form,m.generic,m.company].filter(Boolean).join(' • ')}</span></span>
${m.strength?`<span class="sug-dose">${m.strength}</span>`:''}</button>`).join('');
sugBox.style.display='block'});
document.addEventListener('click',e=>{
if(!e.target.closest('.name-wrap'))sugBox.style.display='none'});
function pickMedicine(index){const m=allBrands[index];selected=m;
nameInput.value=m.name;sugBox.style.display='none';
const box=$('selectedMed');
box.innerHTML=`<span class="sug-icon">${iconFor(m.form)}</span>
<span class="sug-info"><b>${m.name} ${m.strength||''}</b>
<span>${[m.form,m.generic,m.company,m.pack].filter(Boolean).join(' • ')}</span></span>`;
box.style.display='flex';
const mem=recallPrice(m.name,m.strength);
if(mem){if(!sw.classList.contains('on'))sw.onclick();
if(mem.unitsPerStrip)$('unitsPerStrip').value=mem.unitsPerStrip;
if(mem.pricePerStrip)$('pricePerStrip').value=mem.pricePerStrip;
$('priceHint').textContent=T('✓ আগের দাম অটো বসেছে, বদলালে নতুনটাই মনে থাকবে',
'✓ Previous price filled in, changes will be remembered');
stockCalc()}}
const BELA_TIME={
'সকাল':{label:'🌅 সকালের সময়',en:'🌅 Morning time',time:'08:00'},
'দুপুর':{label:'☀️ দুপুরের সময়',en:'☀️ Noon time',time:'14:00'},
'বিকাল':{label:'🌆 বিকালের সময়',en:'🌆 Afternoon time',time:'17:00'},
'রাত':{label:'🌙 রাতের সময়',en:'🌙 Night time',time:'20:00'}};
function makeTimes(){
const old={};
document.querySelectorAll('.dose-time').forEach(t=>old[t.dataset.bela]=t.value);
document.querySelectorAll('#belaPick .opt').forEach(b=>
b.textContent=BELA_NAME[b.dataset.bela][en()?1:0]);
const picked=[...document.querySelectorAll('#belaPick .opt.active')].map(b=>b.dataset.bela);
$('times').innerHTML=picked.map(bela=>`
<div class="mt"><label>${en()?BELA_TIME[bela].en:BELA_TIME[bela].label}</label>
<input type="time" class="dose-time" data-bela="${bela}" value="${old[bela]||BELA_TIME[bela].time}"></div>`).join('')}
document.querySelectorAll('#belaPick .opt').forEach(b=>{
b.onclick=()=>{b.classList.toggle('active');
if(!document.querySelector('#belaPick .opt.active'))b.classList.add('active');
makeTimes()}});
document.querySelectorAll('#instruction .opt').forEach(b=>{
b.onclick=()=>{
document.querySelectorAll('#instruction .opt').forEach(x=>x.classList.remove('active'));
b.classList.add('active')}});
const sw=$('stockSwitch');
sw.onclick=()=>{sw.classList.toggle('on');
$('stockBox').style.display=sw.classList.contains('on')?'block':'none'};
$('start').value=key(new Date());
function stockCalc(){
const strips=+$('strips').value||0,units=+$('unitsPerStrip').value||0,
price=+$('pricePerStrip').value||0;
$('calcStrips').textContent=bn(strips);
$('calcUnits').textContent=bn(strips*units);
$('calcCost').textContent=tk(strips*price)}
function saveMedicine(){
const profile=$('profile').value;
if(!profile){toast(T('আগে নিচের + বাটন থেকে প্রোফাইল তৈরি করুন','Create a profile first from the + button'),'warn');return}
const name=nameInput.value.trim();
if(!name){toast(T('ওষুধের নাম দিন','Enter medicine name'),'warn');nameInput.focus();return}
const stockOn=sw.classList.contains('on');
const strips=stockOn?(+$('strips').value||0):0;
const unitsPerStrip=stockOn?(+$('unitsPerStrip').value||0):0;
const pricePerStrip=stockOn?(+$('pricePerStrip').value||0):0;
if(stockOn&&!strips){toast(T('কয় পাতা কিনলেন ওইটা দিন','Enter how many strips you bought'),'warn');return}
const dose=selected?selected.strength:'';
const medicine={profile,name,dose,
type:selected?typeBn(selected.form):'অন্যান্য',
form:selected?selected.form:'',icon:iconFor(selected?selected.form:''),
generic:selected?selected.generic:'',company:selected?selected.company:'',
pack:selected?selected.pack:'',
times:[...document.querySelectorAll('.dose-time')].map(t=>t.value).sort(),
instruction:document.querySelector('#instruction .active').dataset.val,
start:$('start').value,days:$('days').value||null,
strips,unitsPerStrip,pricePerStrip,
stock:strips&&unitsPerStrip?strips*unitsPerStrip:null,
doctor:$('doctor').value.trim(),note:$('note').value.trim()};
const list=medicines();list.push(medicine);
localStorage.setItem('medicines',JSON.stringify(list));
rememberPrice(name,dose,unitsPerStrip,pricePerStrip);
nameInput.value='';selected=null;
$('selectedMed').style.display='none';$('strips').value='';stockCalc();
goTab(0);toast(name+T(' সেভ হয়েছে',' saved'))}
const tabbar=$('tabbar');
const tbTabs=[...document.querySelectorAll('#tbTabs > button:not(.tb-add)')];
const tbSvg=$('tbSvg');
let curTab=0,chestX=0,chestV=0,chestTo=0,dragging=false,dragStart=null;
const tabCenter=i=>{const a=tbTabs[i].getBoundingClientRect();
return a.left+a.width/2-tbSvg.getBoundingClientRect().left};
function setMenu(open){
$('tbMenu').classList.toggle('open',open);
$('tbAdd').setAttribute('aria-expanded',open)}
function goTab(i){
tbTabs[curTab].removeAttribute('aria-current');curTab=i;
tbTabs[i].setAttribute('aria-current','page');
chestTo=tabCenter(i);setMenu(false);openTab(i);
$('tbEcg').animate([{strokeDashoffset:100},{strokeDashoffset:0}],800);
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
$('tbWave').animate([{transform:'scale(1)',opacity:.9},{transform:'scale(1.9)',opacity:0}],
{duration:700,delay:300,iterations:2});
$('tbSheen').animate([{transform:'translateX(-130%)'},{transform:'translateX(390%)'}],800)}
if(navigator.vibrate)navigator.vibrate(15)}
tbTabs.forEach((b,i)=>b.onclick=()=>{beep();goTab(i)});
$('tbAdd').onclick=e=>setMenu(e.currentTarget.getAttribute('aria-expanded')!=='true');
tabbar.addEventListener('pointerdown',e=>dragStart=e.clientX);
tabbar.addEventListener('pointermove',e=>{
if(dragStart===null)return;
if(Math.abs(e.clientX-dragStart)>10){dragging=true;tabbar.setPointerCapture(e.pointerId)}
if(dragging)chestTo=e.clientX-tbSvg.getBoundingClientRect().left});
const endDrag=()=>{if(dragging){let n=0;
tbTabs.forEach((_,i)=>{
if(Math.abs(tabCenter(i)-chestTo)<Math.abs(tabCenter(n)-chestTo))n=i});
goTab(n)}dragStart=null;dragging=false};
tabbar.addEventListener('pointerup',endDrag);
tabbar.addEventListener('pointercancel',endDrag);
addEventListener('resize',()=>chestTo=tabCenter(curTab));
function tbFrame(){
chestV=(chestV+(chestTo-chestX)*.09)*.76;chestX+=chestV;
const add=$('tbAdd').getBoundingClientRect(),r=tbSvg.getBoundingClientRect();
const px=add.left+add.width/2-r.left,py=add.top-r.top+66,cy=r.height-23;
const d=`M${px} ${py}C${px} ${cy+10} ${(px+chestX)/2} ${cy+14+Math.min(Math.abs(chestV),8)} ${chestX} ${cy}`;
$('tbTube').setAttribute('d',d);$('tbTubeHi').setAttribute('d',d);
$('tbChest').setAttribute('transform',`translate(${chestX} ${cy}) scale(.72)`);
requestAnimationFrame(tbFrame)}
applySettings();stockCalc();
chestX=chestTo=tabCenter(0);tbFrame();render();checkDoseNotifications();