// English by default; the choice is shared with the portfolio home page (same "lang" key).
const KEY = 'site-lang';

function stored() {
  try {
    return localStorage.getItem(KEY) === 'zh' ? 'zh' : 'en';
  } catch {
    return 'en';
  }
}

export let lang = stored();

const STRINGS = {
  en: {
    pageTitle: 'Dayline — Daily planner & weekly timetable',
    brandSub: 'DAILY PLANNER',
    badge: 'My study space',
    home: '← Portfolio',
    newEvent: '+ New event',
    eyebrow: 'PLAN YOUR TIME',
    headline: 'Plan every day, <span>leave room for what matters.</span>',
    storage: 'Saved on this device<br><small>Your data never leaves this browser</small>',
    week: 'Week',
    day: 'Day',
    exportWeek: '↓ Export week',
    exportWeekTitle: 'Export the selected week',
    prev: 'Previous',
    next: 'Next',
    today: 'Today',
    date: 'Date',
    selectHint: 'Select an event to edit',
    focus: 'DAILY FOCUS',
    tipTitle: 'Leave some room',
    tipBody: 'Make space for rest between your plans.',
    legend: 'Course <i class="dot course"></i>　Study <i class="dot study"></i>　Life <i class="dot life"></i>',
    features: 'Weekly recurring classes · Conflict detection',
    close: 'Close',
    title: 'Title',
    titlePlaceholder: 'e.g. Computer Networks',
    category: 'Category',
    course: 'Course',
    study: 'Study',
    life: 'Life',
    start: 'Start',
    end: 'End',
    location: 'Location',
    locationPlaceholder: 'Room or online link',
    notes: 'Notes',
    repeat: 'Repeat weekly on this day',
    until: 'Repeat until',
    seriesHint: 'Editing or deleting a recurring event affects the whole series.',
    delete: 'Delete',
    cancel: 'Cancel',
    save: 'Save event',
    exportBody: 'Export the week that contains the selected date.',
    format: 'Format',
    fmtPng: 'PNG image',
    fmtPdf: 'Single-page PDF',
    fmtIcs: 'Calendar file (ICS)',
    pdfHelp: 'Downloads a one-page landscape planner with each day’s events listed in order.',
    icsIntro: 'After downloading, import the file into your calendar app.',
    icsMac: '<strong>Mac · Apple Calendar</strong><br>Open Calendar → File → Import and choose the ICS file.',
    icsWin: '<strong>Windows · Outlook</strong><br>New or web: Calendar → Add calendar → Upload from file. Classic: File → Open &amp; Export → Import/Export → iCalendar.',
    icsOther: 'Other devices: import into any ICS-compatible calendar app.',
    icsNote: 'Only the selected week is imported, and later edits do not sync. Times use the destination calendar’s local time zone.',
    runExport: 'Export',
    langCode: 'EN',
    switchLabel: 'Language: English. Switch to Chinese',

    days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    time: 'Time',
    weekly: '↻ Weekly',
    conflict: '⚠ Conflict',
    conflictShort: 'Conflict',
    emptyDay: 'A clear day, a fresh start.',
    addEvent: '+ Add event',
    summary: (n, h) => `${n} ${n === 1 ? 'event' : 'events'} · ${h} hours`,
    noLocation: 'No location',
    noEvents: 'No events<br>Start with one small plan.',
    editEvent: 'Edit event',
    saved: 'Saved on this device',
    loadFailed: 'Unable to load saved data. Please keep your browser data intact.',
    confirmConflict: (titles) => `Conflicts with:\n${titles}\n\nSave anyway?`,
    storageFull: 'Storage is full',
    saveFailed: 'Unable to save',
    confirmDelete: 'Delete this event? All occurrences in the series will be deleted.',
    deleteFailed: 'Unable to delete',
    exported: 'File generated. Check your downloads.',
    exportFailed: 'Export failed. Please try again.',

    errTitle: 'Please enter a title',
    errDate: 'Invalid date or category',
    errTime: 'End time must be after start time',
    errUntil: 'Choose a valid repeat end date',
    errLength: 'Location or notes are too long',

    exDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    exLocation: 'Location: ',
    exNotes: 'Notes: ',
    exScheduleTitle: 'Dayline · Weekly schedule',
    exPlannerTitle: 'Dayline · Weekly planner',
    exLocalTime: 'Local time',
    exNoEvents: 'No events',
    exLegend: 'Course · Study · Life',
    exShortened: 'Some text was shortened; see the app or the ICS file for full details.',
    exTooTall: 'Too much content for one image. Please choose PDF.',
    exTooMany: 'Too many events in one day for a readable page. Please use PNG or ICS.',
    exNoImage: 'Unable to create the image',
    exImageFailed: 'Image generation failed',
    exNoPdf: 'Unable to create the PDF',
    exPdfFailed: 'PDF generation failed',
    exInvalidImage: 'Invalid calendar image',
    calName: 'Weekly schedule',
  },
  zh: {
    pageTitle: '日程线 Dayline — 每日行程与周课表',
    brandSub: '日程线',
    badge: '我的学习空间',
    home: '← 作品集',
    newEvent: '＋ 新建安排',
    eyebrow: '规划时间，留白生活',
    headline: '把每一天，安排好。<span>也给重要的事留出空间。</span>',
    storage: '本机保存<br><small>数据只保存在当前浏览器</small>',
    week: '周课表',
    day: '每日行程',
    exportWeek: '↓ 导出本周',
    exportWeekTitle: '导出所选日期所在的一周',
    prev: '上一页',
    next: '下一页',
    today: '今天',
    date: '日期',
    selectHint: '点击安排以编辑',
    focus: '每日聚焦',
    tipTitle: '留一点空白',
    tipBody: '课程之外，也为休息和生活留出时间。',
    legend: '课程 <i class="dot course"></i>　学习 <i class="dot study"></i>　生活 <i class="dot life"></i>',
    features: '每周重复课程 · 时间冲突提示',
    close: '关闭',
    title: '名称',
    titlePlaceholder: '例如：计算机网络',
    category: '类型',
    course: '课程',
    study: '学习',
    life: '生活',
    start: '开始时间',
    end: '结束时间',
    location: '地点',
    locationPlaceholder: '教室或线上链接',
    notes: '备注',
    repeat: '每周同一天重复',
    until: '重复截止日期',
    seriesHint: '编辑或删除重复安排会影响整个系列。',
    delete: '删除',
    cancel: '取消',
    save: '保存安排',
    exportBody: '导出当前所选日期所在的一周。',
    format: '导出方式',
    fmtPng: 'PNG 图片',
    fmtPdf: 'PDF 单页周课表',
    fmtIcs: '系统日历（ICS）',
    pdfHelp: '直接下载一页横向周计划，每天的事项依次罗列。',
    icsIntro: '下载后，请按使用的日历软件导入。',
    icsMac: '<strong>Mac · Apple 日历</strong><br>打开“日历”，选择“文件 → 导入”，选择 ICS 文件。',
    icsWin: '<strong>Windows · Outlook</strong><br>新版或网页版：日历 → 添加日历 → 从文件上传。经典版：文件 → 打开和导出 → 导入/导出 → iCalendar。',
    icsOther: '其他设备：在支持 ICS 的日历软件中导入。',
    icsNote: '仅导入所选周，不会自动同步后续修改。时间按目标日历的本地时区解释，导入前请核对时区。',
    runExport: '开始导出',
    langCode: '中文',
    switchLabel: '语言：中文。切换到英文 / Switch to English',

    days: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'],
    time: '时间',
    weekly: '↻ 每周',
    conflict: '⚠ 时间冲突',
    conflictShort: '冲突',
    emptyDay: '今天，留给新的可能。',
    addEvent: '＋ 添加安排',
    summary: (n, h) => `${n} 项安排 · ${h} 小时`,
    noLocation: '未设置地点',
    noEvents: '暂无安排<br>从一件小事开始。',
    editEvent: '编辑安排',
    saved: '已保存到本机',
    loadFailed: '无法读取保存的数据，请勿清除浏览器数据。',
    confirmConflict: (titles) => `与以下安排冲突：\n${titles}\n\n仍然保存？`,
    storageFull: '保存空间不足',
    saveFailed: '保存失败',
    confirmDelete: '删除此安排？重复安排将删除整个系列。',
    deleteFailed: '删除失败',
    exported: '已生成文件，请查看下载。',
    exportFailed: '导出失败，请重试。',

    errTitle: '请填写名称',
    errDate: '日期或类型无效',
    errTime: '结束时间必须晚于开始时间',
    errUntil: '请选择有效的重复截止日期',
    errLength: '地点或备注过长',

    exDays: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
    exLocation: '地点：',
    exNotes: '备注：',
    exScheduleTitle: '日程线 · 每周行程',
    exPlannerTitle: '日程线 · 每周课表',
    exLocalTime: '本地时间',
    exNoEvents: '暂无安排',
    exLegend: '课程 · 学习 · 生活',
    exShortened: '空间有限，部分文字已省略；完整内容请查看应用或 ICS。',
    exTooTall: '本周内容过多，请选择 PDF。',
    exTooMany: '单日事项过多，无法清晰放入一页；请使用 PNG 或 ICS。',
    exNoImage: '无法创建图片',
    exImageFailed: '图片生成失败',
    exNoPdf: '无法创建 PDF',
    exPdfFailed: 'PDF 生成失败',
    exInvalidImage: '无效的日历图像',
    calName: '每周行程',
  },
};

export function t(key, ...args) {
  const value = STRINGS[lang][key] ?? STRINGS.en[key];
  if (value === undefined) return key;
  return typeof value === 'function' ? value(...args) : value;
}

// Errors thrown with a string key (see model.mjs) are shown in the current language.
export const errorText = (error, fallback) =>
  (error && error.message && t(error.message)) || t(fallback);

export function applyStatic() {
  const root = document.documentElement;
  root.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.title = t('pageTitle');
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    node.innerHTML = t(node.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-attr]').forEach((node) => {
    node.dataset.i18nAttr.split(';').forEach((pair) => {
      const [attribute, key] = pair.split(':');
      node.setAttribute(attribute, t(key));
    });
  });
}

export function setLang(next) {
  lang = next === 'zh' ? 'zh' : 'en';
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    // The choice still applies for this visit.
  }
  applyStatic();
}

// Follow a language change made on the home page in another tab.
export function onExternalChange(callback) {
  window.addEventListener('storage', (event) => {
    if (event.key === KEY) {
      lang = event.newValue === 'zh' ? 'zh' : 'en';
      applyStatic();
      callback();
    }
  });
}
