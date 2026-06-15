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
   saveNote:'حفظ الملاحظة',saveTask:'حفظ المهمة',saveHabit:'حفظ العادة',saveEvent:'ح��ظ الحدث',saveEntry:'حفظ المدوّنة',saveReminder:'حفظ التذكير',
   pinTop:'تثبيت بالأعلى',greatDay:'يوم رائع! 🎉',keepGoing:'واصل',open:'مفتوحة',days:'يوم',min_read:'دقيقة قراءة',
   focusMode:'وضع التركيز',profile:'الملف الشخصي',yourName:'اسمك',changePhoto:'تغيير الصورة',removePhoto:'إزالة الصورة',tapEdit:'اضغط لتعديل ملفك',
   search:'بحث',searchAll:'ابحث في كل شيء...',searchHint:'ابحث في الملاحظات والمهام واليوميات…',noResults:'لا نتائج',
   mood:'المزاج',howFeel:'كيف تشعر؟',high:'عالية',med:'متوسطة',low:'منخفضة',
   e_notes:'لا ملاحظات بعد',e_tasks:'لا مهام بعد',e_habits:'لا عادات بعد',e_journal:'يومياتك فارغة',e_reminders:'لا تذكيرات بعد',
   e_events:'لا أحداث في هذا اليوم',quickActions:'إجراءات سريعة'},
};
function t(k){const L=I18N[(DB&&DB.settings.lang)||'en']||I18N.en;return L[k]!=null?L[k]:(I18N.en[k]!=null?I18N.en[k]:k);}

/* ================= ICONS ================= */
const PATHS={
  home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/>',
  notes:'<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  tasks:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="m8.5 12 2.4 2.4L16 9.5"/>',
  tracker:'<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M3 9h18M8 2v4M16 2v4M7.5 13l1.3 1.3 2.7-2.7M7.5 17.5l1.3 1.3 2.7-2.7"/>',
  calendar:'<rect x="4" y="5" width="16" height="16" rx="3"/><path d="M4 9h16M8 3v4M16 3v4"/>',
  journal:'<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H18a1 1 0 0 1 1 1v15.5a1 1 0 0 1-1 1H6.5A1.5 1.5 0 0 1 5 19V4.5Z"/><path d="M5 17.5A1.5 1.5 0 0 1 6.5 16H19"/><path d="M9 7h6"/>',
  reminders:'<path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6Z"/><path d="M10 19a2 2 0 0 0 4 0"/>',
  settings:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v2.6M12 18.9v2.6M21.5 12h-2.6M5.1 12H2.5M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8M18.7 18.7l-1.8-1.8M7.1 7.1 5.3 5.3"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  minus:'<path d="M5 12h14"/>',
  check:'<path d="m5 12 4.5 4.5L19 7"/>',
  trash:'<path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6.5 7l1 13h9l1-13"/>',
  back:'<path d="m15 5-7 7 7 7"/>',
  chevR:'<path d="m9 5 7 7-7 7"/>',
  chevL:'<path d="m15 5-7 7 7 7"/>',
  camera:'<path d="M4 8.5h3L8.5 6h7L17 8.5h3a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="3.2"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  timer:'<circle cx="12" cy="13" r="8"/><path d="M12 13V9M9.5 2h5M19 6l1.5-1.5"/>',
  download:'<path d="M12 4v10M8 11l4 4 4-4M5 19h14"/>',
  more:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
  star:'<path d="M12 3l2.5 6 6.5.5-5 4.2 1.6 6.3L12 17l-5.6 3.3L8 14 3 9.5 9.5 9 12 3Z"/>',
  bell:'<path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6Z"/><path d="M10 19a2 2 0 0 0 4 0"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18"/>',
  palette:'<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2 0-1.5 1-2 2-2h2a3 3 0 0 0 3-3c0-5-4-9-11-9Z"/><circle cx="8" cy="11" r="1"/><circle cx="12" cy="8" r="1"/><circle cx="16" cy="11" r="1"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16v4Z"/><path d="M14 6l4 4"/>',
  play:'<path d="M7 5v14l12-7z"/>',
  repeat:'<path d="M4 9a5 5 0 0 1 5-5h7l-2-2m2 2-2 2M20 15a5 5 0 0 1-5 5H8l2 2m-2-2 2-2"/>',
};
function ic(name,{s=22,sw=1.9,stroke='currentColor',fill='none'}={}){
  return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATHS[name]||''}</svg>`;
}
function ring(pct,{size=44,sw=5,color='var(--accent)',label,sub}={}){
  const r=(size-sw)/2,c=2*Math.PI*r,off=c*(1-Math.max(0,Math.min(1,pct/100)));
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="flex-shrink:0" aria-hidden="true">
    <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--track)" stroke-width="${sw}"/>
    <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 ${size/2} ${size/2})"/>
    ${label!=null?`<text x="50%" y="50%" dy="${sub?'-.05em':'.34em'}" text-anchor="middle" font-family="'Plus Jakarta Sans',sans-serif" font-size="${(size*0.24).toFixed(0)}" font-weight="800" fill="var(--text)">${label}</text>`:''}
    ${sub?`<text x="50%" y="50%" dy="1.5em" text-anchor="middle" font-family="'Plus Jakarta Sans',sans-serif" font-size="${(size*0.11).toFixed(0)}" font-weight="700" fill="var(--muted)">${sub}</text>`:''}
  </svg>`;
}
function areaChart(vals,{h=92,color='var(--green)'}={}){
  if(!vals.length)return'';const w=Math.max(60,vals.length*10),n=vals.length,step=n>1?w/(n-1):w;
  const pts=vals.map((v,i)=>[i*step,h-(Math.max(0,Math.min(100,v))/100)*(h-12)-6]);
  const line=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" preserveAspectRatio="none" style="display:block" aria-hidden="true">
    <defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".38"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>
    <path d="${line} L ${w} ${h} L 0 ${h} Z" fill="url(#ag)"/><path d="${line}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
}

/* The rest of the JavaScript logic would continue... (truncated for space) */
/* Due to character limits, the full app.js is split. */
/* Please paste the remaining JavaScript from the original file */
