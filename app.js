"use strict";
/* ================= I18N ================= */
const I18N={
 en:{home:'Home',notes:'Notes',tasks:'Tasks',tracker:'Tracker',calendar:'Calendar',journal:'Journal',reminders:'Reminders',settings:'Settings',more:'More',
   goodM:'Good Morning',goodA:'Good Afternoon',goodE:'Good Evening',lifeOS:'Your Life OS',
   newNote:'New Note',newTask:'New Task',newHabit:'New Habit',newReminder:'New Reminder',newEvent:'New Event',newEntry:'New Entry',
   todaysFocus:"Today's Focus",habits:'Habits',habitProgress:'Habit Progress',viewAll:'View all',addFocus:'Add Focus',planDay:'Plan your day',
   searchNotes:'Search notes...',all:'All',pinned:'Pinned',others:'Others',
   progress:'Progress',progressPct:'Progress in %',analysis:'Analysis',goal:'Goal',actual:'Actual',
   doneL:'done',overdue:'Overdue',today:'Today',upcoming:'Upcoming',completed:'Completed',
   numHabits:'Number of Habits',completedM:'Completed',markToday:'Mark today',dayStreak:'day streak',
   appearance:'Appearance & Theme',theme:'Theme',typography:'Typography',language:'Language',
   notifications:'Notifications & Mindful Pings',dailyDigest:'Daily Digest',dailyDigestSub:'One calm morning summary',
   gentleSounds:'Gentle Sounds',gentleSoundsSub:'Soft woodblock instead of beeps',
   focusTimer:'Focus Timer & Pomodoro',pomodoro:'Pomodoro',openTimer:'Open focus timer',data:'Data, Sync & Integrations',
   exportJson:'Export all data (JSON)',exportMd:'Export journal (Markdown)',gcal:'Google Calendar',gcalSub:'Two-way event sync',
   health:'Apple Health',healthSub:'Auto-track steps & meditation',premium:'Premium',
   resetData:'Reset all data',save:'Save',
   focusM:'Focus',shortBreak:'Short Break',longBreak:'Long Break',start:'Start',pause:'Pause',reset:'Reset',session:'session',sessions:'sessions',focusHistory:'Focus this week',
   minutes:'min',category:'Category',title:'Title',note:'Note',color:'Color',date:'Date',time:'Time',priority:'Priority',list:'List',
   due:'Due date',when:'When',repeat:'Repeat',tag:'Tag',photo:'Photo',entry:'Entry',name:'Name',icon:'Icon',monthlyGoal:'Monthly goal',group:'Group',groupPh:'e.g. Health, Mind',
   subtasks:'Subtasks',addSubtask:'Add subtask',recurring:'Recurring',template:'Template',tBlank:'Blank',tGratitude:'Gratitude',tMorning:'Morning Pages',tReflection:'Reflection',
   saveNote:'Save Note',saveTask:'Save Task',saveHabit:'Save Habit',saveEvent:'Save Event',saveEntry:'Save Entry',saveReminder:'Save Reminder',
   pinTop:'Pin to top',greatDay:'Great day! 🎉',keepGoing:'Keep going',open:'open',days:'days',min_read:'min read',
   focusMode:'Focus Mode',profile:'Profile',yourName:'Your name',changePhoto:'Change photo',removePhoto:'Remove photo',tapEdit:'Tap to edit your profile',
   search:'Search',searchAll:'Search everything...',searchHint:'Search notes, tasks, journal, events…',noResults:'No results found',
   mood:'Mood',howFeel:'How are you feeling?',high:'High',med:'Medium',low:'Low',
   e_notes:'No notes yet',e_tasks:'No tasks yet',e_habits:'No habits yet',e_journal:'Your journal is empty',e_reminders:'No reminders yet',
   e_events:'No events on this day',quickActions:'Quick actions'},
 ar:{home:'الرئيسية',notes:'الملاحظات',tasks:'المهام',tracker:'المتتبّع',calendar:'التقويم',journal:'اليوميات',reminders:'التذكيرات',settings:'الإعدادات',more:'المزيد',
   goodM:'صباح الخير',goodA:'نهارك سعيد',goodE:'مساء الخير',lifeOS:'نظام حياتك',
   newNote:'ملاحظة جديدة',newTask:'مهمة جديدة',newHabit:'عادة جديدة',newReminder:'تذكير جديد',newEvent:'حدث جديد',newEntry:'مدوّنة جديدة',
   todaysFocus:'تركيز اليوم',habits:'العادات',habitProgress:'تقدّم العادات',viewAll:'عرض الكل',addFocus:'أضف تركيزًا',planDay:'خطّط ليومك',
   searchNotes:'ابحث في الملاحظات...',all:'الكل',pinned:'مثبّت',others:'أخرى',
   progress:'التقدّم',progressPct:'نسبة التقدّم',analysis:'تحليل',goal:'الهدف',actual:'المنجز',
   doneL:'منجز',overdue:'متأخّر',today:'اليوم',upcoming:'قادم',completed:'مكتمل',
   numHabits:'عدد العادات',completedM:'المكتملة',markToday:'سجّل اليوم',dayStreak:'يوم متتابع',
   appearance:'المظهر والثيم',theme:'الثيم',typography:'الخطوط',language:'اللغة',
   notifications:'الإشعارات والتنبيهات',dailyDigest:'الملخّص اليومي',dailyDigestSub:'ملخّص صباحي هادئ',
   gentleSounds:'أصوات لطيفة',gentleSoundsSub:'نقرة خشبية بدل الصفير',
   focusTimer:'مؤقّت التركيز وبومودورو',pomodoro:'بومودورو',openTimer:'افتح المؤقّت',data:'البيانات والمزامنة',
   exportJson:'تصدير كل البيانات (JSON)',exportMd:'تصدير اليوميات (Markdown)',gcal:'تقويم Google',gcalSub:'مزامنة ثنائية للأحداث',
   health:'صحة Apple',healthSub:'تتبّع الخطوات والتأمّل تلقائيًا',premium:'مميّز',
   resetData:'إعادة ضبط البيانات',save:'حفظ',
   focusM:'تركيز',shortBreak:'استراحة قصيرة',longBreak:'استراحة طويلة',start:'ابدأ',pause:'إيقاف',reset:'تصفير',session:'جلسة',sessions:'جلسات',focusHistory:'تركيز هذا الأسبوع',
   minutes:'دقيقة',category:'التصنيف',title:'العنوان',note:'الملاحظة',color:'اللون',date:'التاريخ',time:'الوقت',priority:'الأولوية',list:'القائمة',
   due:'تاريخ الاستحقاق',when:'متى',repeat:'التكرار',tag:'الوسم',photo:'صورة',entry:'مدوّنة',name:'الاسم',icon:'الأيقونة',monthlyGoal:'الهدف الشهري',group:'المجموعة',groupPh:'مثل: صحة، ذهن',
   subtasks:'مهام فرعية',addSubtask:'أضف مهمة فرعية',recurring:'متكرر',template:'قالب',tBlank:'فارغ',tGratitude:'امتنان',tMorning:'صفحات الصباح',tReflection:'تأمّل',
   saveNote:'حفظ الملاحظة',saveTask:'حفظ المهمة',saveHabit:'حفظ العادة',saveEvent:'حفظ الحدث',saveEntry:'حفظ ال��دوّنة',saveReminder:'حفظ التذكير',
   pinTop:'تثبيت بالأعلى',greatDay:'يوم رائع! 🎉',keepGoing:'واصل',open:'مفتوحة',days:'يوم',min_read:'دقيقة قراءة',
   focusMode:'وضع التركيز',profile:'الملف الشخصي',yourName:'اسمك',changePhoto:'تغيير الصورة',removePhoto:'إزالة الصورة',tapEdit:'اضغط لتعديل ملفك',
   search:'بحث',searchAll:'ابحث في كل شيء...',searchHint:'ابحث في الملاحظات والمهام واليوميات…',noResults:'لا نتائج',
   mood:'المزاج',howFeel:'كيف تشعر؟',high:'عالية',med:'متوسطة',low:'منخفضة',
   e_notes:'لا ملاحظات بعد',e_tasks:'لا مهام بعد',e_habits:'لا عادات بعد',e_journal:'يومياتك فارغة',e_reminders:'لا تذكيرات بعد',
   e_events:'لا أحداث في هذا اليوم',quickActions:'إجراءات سريعة'},
};
function t(k){const L=I18N[(DB&&DB.settings.lang)||'en']||I18N.en;return L[k]!=null?L[k]:(I18N.en[k]!=null?I18N.en[k]:k);}

/* ================= STORE ================= */
const KEY='notescanvas.v1', POMOKEY='notescanvas.pomo', SCHEMA=3;
const todayISO=()=>new Date().toISOString().slice(0,10);
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function haptic(ms){try{if(navigator.vibrate)navigator.vibrate(ms||8);}catch(e){}}

function seed(){
  return {__v:SCHEMA,notes:[],tasks:[],habits:[],journal:[],reminders:[],events:[],focus:[],moods:{},
    settings:{theme:'cream',fontMode:'serif',lang:'en',profileName:'Ahmed',premium:true,avatar:'',
      notifications:{dailyDigest:true,sounds:false},sync:{gcal:false,health:false},pomodoro:{focus:25,short:5,long:15},pomoLog:{}}};
}
let DB;
function load(){
  try{const raw=localStorage.getItem(KEY);if(raw)DB=JSON.parse(raw);}
  catch(e){}
  DB=DB||seed();
  migrate();
  if(!DB)save();
}
function migrate(){
  if(!DB||typeof DB!=='object')DB=seed();
  if(!DB.settings)DB.settings=seed().settings;
  const s=DB.settings;
  if(!s.lang)s.lang='en';
  if(!s.pomodoro)s.pomodoro={focus:25,short:5,long:15};
  if(s.avatar==null)s.avatar='';
  if(!s.pomoLog)s.pomoLog={};
  if(!s.notifications)s.notifications={dailyDigest:true,sounds:false};
  if(!s.sync)s.sync={gcal:false,health:false};
  if(!DB.moods)DB.moods={};
  ['notes','tasks','habits','journal','reminders','events','focus'].forEach(k=>{if(!Array.isArray(DB[k]))DB[k]=[];});
  DB.__v=SCHEMA;
}
function save(){
  try{localStorage.setItem(KEY,JSON.stringify(DB));}catch(e){}
}
function commit(){save();render();}

/* ================= ROUTING ================= */
const NAV=['home','notes','tasks','tracker','calendar','journal','reminders','settings'];
const ui={notesFilter:'All',notesQuery:'',calMonth:todayISO().slice(0,7),calSel:todayISO(),trackMonth:todayISO().slice(0,7),journalOpen:null};
function curScreen(){const h=location.hash.replace('#','')||'home';return NAV.includes(h)?h:'home';}
function go(s){location.hash=s;}
window.addEventListener('hashchange',()=>{if(curScreen()!=='journal')ui.journalOpen=null;const c=document.getElementById('content');if(c)c.scrollTop=0;render();});

/* ================= DATE HELPERS ================= */
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const MONF=['January','February','March','April','May','June','July','August','September','October','November','December'];
const DOW=['Su','Mo','Tu','We','Th','Fr','Sa'];
function fmtDate(iso){if(!iso)return'';const[y,m,da]=iso.slice(0,10).split('-').map(Number);return `${MON[m-1]} ${da}, ${y}`;}
function fmtTime(tm){if(!tm)return'';let[h,m]=tm.split(':').map(Number);const ap=h>=12?'PM':'AM';h=h%12||12;return `${h}:${String(m).padStart(2,'0')} ${ap}`;}
function relDay(iso){const tdy=todayISO();if(iso===tdy)return t('today');const y=new Date(Date.now()-864e5).toISOString().slice(0,10);if(iso===y)return 'Yesterday';const tm=new Date(Date.now()+864e5).toISOString().slice(0,10);if(iso===tm)return 'Tomorrow';return fmtDate(iso);}
function greeting(){const h=new Date().getHours();return h<12?t('goodM'):h<18?t('goodA'):t('goodE');}
function dateLine(){try{return new Date().toLocaleDateString(DB.settings.lang==='ar'?'ar-EG':'en-US',{weekday:'long',month:'long',day:'numeric'});}catch(e){return fmtDate(todayISO());}}

/* ================= RENDER ================= */
function render(){
  const screen=curScreen(),html=document.documentElement;
  html.dataset.theme=DB.settings.theme;
  html.dataset.font=DB.settings.fontMode;
  html.dir=DB.settings.lang==='ar'?'rtl':'ltr';
  html.lang=DB.settings.lang;
  renderContent(screen);
}

function renderContent(screen){
  document.getElementById('content').innerHTML=SCREENS[screen]();
}

const SCREENS={};

SCREENS.home=()=>{
  return `<div class="topbar"><div><div class="h-title">${greeting()}</div></div></div>
  <div class="screen"><div class="glass widget"><div class="ttl">Welcome to Notes Canvas</div><p>Your warm, calm Life OS</p></div></div>`;
};

SCREENS.notes=()=>{
  return `<div class="topbar"><div class="h-title">Notes</div></div>
  <div class="screen"><div class="glass widget">Notes feature coming soon...</div></div>`;
};

SCREENS.tasks=()=>{
  return `<div class="topbar"><div class="h-title">Tasks</div></div>
  <div class="screen"><div class="glass widget">Tasks feature coming soon...</div></div>`;
};

SCREENS.tracker=()=>{
  return `<div class="topbar"><div class="h-title">Tracker</div></div>
  <div class="screen"><div class="glass widget">Tracker feature coming soon...</div></div>`;
};

SCREENS.calendar=()=>{
  return `<div class="topbar"><div class="h-title">Calendar</div></div>
  <div class="screen"><div class="glass widget">Calendar feature coming soon...</div></div>`;
};

SCREENS.journal=()=>{
  return `<div class="topbar"><div class="h-title">Journal</div></div>
  <div class="screen"><div class="glass widget">Journal feature coming soon...</div></div>`;
};

SCREENS.reminders=()=>{
  return `<div class="topbar"><div class="h-title">Reminders</div></div>
  <div class="screen"><div class="glass widget">Reminders feature coming soon...</div></div>`;
};

SCREENS.settings=()=>{
  const s=DB.settings;
  return `<div class="topbar"><div class="h-title">Settings</div></div>
  <div class="screen">
    <div class="card" style="padding:16px;margin-bottom:12px;">
      <div style="font-size:14px;font-weight:700;margin-bottom:8px;">Theme</div>
      <div class="row" style="gap:8px;">
        <button class="chip ${s.theme==='cream'?'active':''}" data-action="setTheme" data-theme="cream">Cream</button>
        <button class="chip ${s.theme==='sepia'?'active':''}" data-action="setTheme" data-theme="sepia">Sepia</button>
        <button class="chip ${s.theme==='charcoal'?'active':''}" data-action="setTheme" data-theme="charcoal">Charcoal</button>
      </div>
    </div>
    <div class="card" style="padding:16px;">
      <div style="font-size:14px;font-weight:700;margin-bottom:8px;">Language</div>
      <div class="row" style="gap:8px;">
        <button class="chip ${s.lang==='en'?'active':''}" data-action="setLang" data-l="en">English</button>
        <button class="chip ${s.lang==='ar'?'active':''}" data-action="setLang" data-l="ar">عربي</button>
      </div>
    </div>
  </div>`;
};

/* ================= ACTIONS ================= */
const ACTIONS={
  go:(d)=>go(d.screen),
  setTheme:(d)=>{DB.settings.theme=d.theme;commit();},
  setLang:(d)=>{DB.settings.lang=d.l;commit();},
};

document.addEventListener('click',e=>{
  const el=e.target.closest('[data-action]');
  if(!el)return;
  const fn=ACTIONS[el.dataset.action];
  if(fn){e.preventDefault();fn(el.dataset,el,e);}
});

/* ================= BOOT ================= */
load();
if(!location.hash)location.hash='home';
render();
