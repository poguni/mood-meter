// ── DATA ──
const MOODS = {
  red: [
    [{kr:'격분한',en:'Enraged'},{kr:'공황에 빠진',en:'Panicked'},{kr:'스트레스 받는',en:'Stressed'},{kr:'초조한',en:'Jittery'},{kr:'충격받은',en:'Shocked'}],
    [{kr:'격노한',en:'Livid'},{kr:'몹시 화가 난',en:'Furious'},{kr:'좌절한',en:'Frustrated'},{kr:'신경이 날카로운',en:'Tense'},{kr:'망연자실한',en:'Stunned'}],
    [{kr:'화가 치밀어 오른',en:'Fuming'},{kr:'겁먹은',en:'Frightened'},{kr:'화난',en:'Angry'},{kr:'초조한',en:'Nervous'},{kr:'안절부절못하는',en:'Restless'}],
    [{kr:'불안한',en:'Anxious'},{kr:'우려하는',en:'Apprehensive'},{kr:'근심하는',en:'Worried'},{kr:'짜증나는',en:'Irritated'},{kr:'거슬리는',en:'Annoyed'}],
    [{kr:'불쾌한',en:'Repulsed'},{kr:'골치 아픈',en:'Troubled'},{kr:'염려하는',en:'Concerned'},{kr:'마음이 불편한',en:'Uneasy'},{kr:'언짢은',en:'Peeved'}],
  ],
  yellow: [
    [{kr:'놀란',en:'Surprised'},{kr:'긍정적인',en:'Upbeat'},{kr:'흥겨운',en:'Festive'},{kr:'아주 신나는',en:'Exhilarated'},{kr:'황홀한',en:'Ecstatic'}],
    [{kr:'들뜬',en:'Hyper'},{kr:'쾌활한',en:'Cheerful'},{kr:'동기 부여된',en:'Motivated'},{kr:'영감을 받은',en:'Inspired'},{kr:'의기양양한',en:'Elated'}],
    [{kr:'기운이 넘치는',en:'Energized'},{kr:'활발한',en:'Lively'},{kr:'흥분한',en:'Excited'},{kr:'낙관적인',en:'Optimistic'},{kr:'열광하는',en:'Enthusiastic'}],
    [{kr:'만족스러운',en:'Pleased'},{kr:'집중하는',en:'Focused'},{kr:'행복한',en:'Happy'},{kr:'자랑스러운',en:'Proud'},{kr:'짜릿한',en:'Thrilled'}],
    [{kr:'유쾌한',en:'Pleasant'},{kr:'기쁜',en:'Joyful'},{kr:'희망찬',en:'Hopeful'},{kr:'재미있는',en:'Playful'},{kr:'더없이 행복한',en:'Blissful'}],
  ],
  blue: [
    [{kr:'역겨운',en:'Disgusted'},{kr:'침울한',en:'Glum'},{kr:'실망스러운',en:'Disappointed'},{kr:'의욕 없는',en:'Down'},{kr:'냉담한',en:'Apathetic'}],
    [{kr:'비관적인',en:'Pessimistic'},{kr:'시무룩한',en:'Morose'},{kr:'낙담한',en:'Discouraged'},{kr:'슬픈',en:'Sad'},{kr:'지루한',en:'Bored'}],
    [{kr:'소외된',en:'Alienated'},{kr:'비참한',en:'Miserable'},{kr:'쓸쓸한',en:'Lonely'},{kr:'기죽은',en:'Disheartened'},{kr:'피곤한',en:'Tired'}],
    [{kr:'의기소침한',en:'Despondent'},{kr:'우울한',en:'Depressed'},{kr:'뚱한',en:'Sullen'},{kr:'기진맥진한',en:'Exhausted'},{kr:'지친',en:'Fatigued'}],
    [{kr:'절망한',en:'Despairing'},{kr:'가망 없는',en:'Hopeless'},{kr:'고독한',en:'Desolate'},{kr:'소모된',en:'Spent'},{kr:'진이 빠진',en:'Drained'}],
  ],
  green: [
    [{kr:'속 편한',en:'At Ease'},{kr:'태평한',en:'Easygoing'},{kr:'자족하는',en:'Content'},{kr:'다정한',en:'Loving'},{kr:'충만한',en:'Fulfilled'}],
    [{kr:'평온한',en:'Calm'},{kr:'안전한',en:'Secure'},{kr:'만족스러운',en:'Satisfied'},{kr:'감사하는',en:'Grateful'},{kr:'감동적인',en:'Touched'}],
    [{kr:'여유로운',en:'Relaxed'},{kr:'차분한',en:'Chill'},{kr:'편안한',en:'Restful'},{kr:'축복받은',en:'Blessed'},{kr:'안정적인',en:'Balanced'}],
    [{kr:'한가로운',en:'Metlow'},{kr:'생각에 잠긴',en:'Thoughtful'},{kr:'평화로운',en:'Peaceful'},{kr:'편한',en:'Comfortable'},{kr:'근심 걱정 없는',en:'Carefree'}],
    [{kr:'나른한',en:'Sleepy'},{kr:'흐뭇한',en:'Complacent'},{kr:'고요한',en:'Tranquil'},{kr:'안락한',en:'Cozy'},{kr:'안온한',en:'Serene'}],
  ]
};
const Q_LABELS = { red:'빨강', yellow:'노랑', blue:'파랑', green:'초록' };
const Q_COLORS = { red:'#e74c3c', yellow:'#f39c12', blue:'#3498db', green:'#2ecc71' };
// 각 구역 색상: inner=중심(밝음), outer=바깥(어두움)
const Q_GRAD = {
  red:    { inner: [249,123, 38], outer: [130, 31, 34] },  // #F97B26 → #821F22
  yellow: { inner: [250,231,103], outer: [249,173, 38] },  // #FAE767 → #F9AD26
  blue:   { inner: [ 38,164,240], outer: [ 35, 30,129] },  // #26A4F0 → #231E81
  green:  { inner: [155,212, 37], outer: [ 34,141, 35] },  // #9BD425 → #228D23
};
// 각 구역의 "중심까지의 거리" 계산 (0=가장 바깥, 1=중심 근처)
// 배치: red(좌상) yellow(우상) / blue(좌하) green(우하)
// → 각 구역에서 전체 무드미터 중앙에 가까운 꼭짓점이 1
const Q_CENTER_EDGE = {
  red:    (row, col) => (row / 4) * 0.5 + (col / 4) * 0.5,
  yellow: (row, col) => (row / 4) * 0.5 + ((4-col) / 4) * 0.5,
  blue:   (row, col) => ((4-row) / 4) * 0.5 + (col / 4) * 0.5,
  green:  (row, col) => ((4-row) / 4) * 0.5 + ((4-col) / 4) * 0.5,
};

let students = [];
let records = []; // {id, date, time, studentNum, name, gender, quadrant, kr, en}
let pendingRecords = []; // 서버 전송 대기 중인 레코드들
let selectedStudent = null;
let selectedDetailStudentName = null;
let chartQ = null, chartT = null, chartTop = null;
let chartStudentQInstance = null;
let currentClass = "";
let classes = [];

function getChartThemeSettings() {
  const isLight = document.body.classList.contains('theme-light');
  const isPastel = document.body.classList.contains('theme-pastel');
  const isApple = document.body.classList.contains('theme-apple');
  
  if (isLight) {
    return {
      textColor: '#475569',
      gridColor: 'rgba(0, 0, 0, 0.05)'
    };
  } else if (isPastel) {
    return {
      textColor: '#3c1e1e',
      gridColor: 'rgba(60, 30, 30, 0.08)'
    };
  } else if (isApple) {
    return {
      textColor: '#1d1d1f',
      gridColor: 'rgba(0, 0, 0, 0.05)'
    };
  } else {
    return {
      textColor: 'rgba(255,255,255,0.7)',
      gridColor: 'rgba(255,255,255,0.05)'
    };
  }
}

function changeTheme(theme) {
  document.body.classList.remove('theme-dark', 'theme-light', 'theme-pastel', 'theme-apple');
  document.body.classList.add('theme-' + theme);
  
  const select = document.getElementById('theme-select');
  if (select) {
    select.value = theme;
  }
  
  localStorage.setItem('mm_theme', theme);
  
  // Re-render charts to apply theme label colors
  if (document.getElementById('page-dashboard').classList.contains('active')) {
    renderDashboard();
  }
  if (document.getElementById('page-student-detail').classList.contains('active')) {
    renderStudentDetail();
  }
}

// ── STORAGE ──
const GAS_API_URL = "https://script.google.com/macros/s/AKfycbxjRrb7Xu1kubvbIvyE27hXljVS5ozC13ii1hDWp74XyfHIYftrvvu4RbBPtI4E48VksQ/exec"; // 구글 앱스 스크립트 웹앱 배포 후 획득한 URL을 여기에 입력하세요.

function saveLocal() {
  localStorage.setItem('mm_records_' + currentClass, JSON.stringify(records));
  localStorage.setItem('mm_students_' + currentClass, JSON.stringify(students));
  localStorage.setItem('mm_pending_records_' + currentClass, JSON.stringify(pendingRecords));
  localStorage.setItem('mm_current_class', currentClass);
}

function loadLocalOnly() {
  try { records = JSON.parse(localStorage.getItem('mm_records_' + currentClass)) || []; } catch(e){ records=[]; }
  try { students = JSON.parse(localStorage.getItem('mm_students_' + currentClass)) || []; } catch(e){ students=[]; }
  try { pendingRecords = JSON.parse(localStorage.getItem('mm_pending_records_' + currentClass)) || []; } catch(e){ pendingRecords=[]; }
  
  if (students.length) {
    showStudentList();
  } else {
    document.getElementById('student-list-area').style.display = 'none';
    renderStudentList();
  }
  
  if (typeof populateDetailButtons === 'function') {
    populateDetailButtons();
  }
}

// 명단 동기화 전용 세이브 함수 (감정 기록 전체 덮어쓰기 방지를 위해 records 제외)
function save() {
  if (!currentClass) return;
  saveLocal();
  if (!GAS_API_URL || GAS_API_URL.startsWith("YOUR_GAS")) {
    console.warn("GAS_API_URL이 설정되지 않아 로컬 저장소에만 저장되었습니다.");
    return;
  }
  
  // 백그라운드 비동기 동기화 진행 (CORS preflight 방지)
  fetch(GAS_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain"
    },
    body: JSON.stringify({
      action: "syncData",
      class: currentClass,
      students: students
    })
  })
  .then(res => res.json())
  .then(data => {
    if (data && data.success) {
      console.log(currentClass + " 학급 학생 명단 구글 스프레드시트 동기화 완료. ✅");
    } else {
      console.error("구글 스프레드시트 명단 동기화 실패:", data ? data.message : "응답 없음");
    }
  })
  .catch(err => {
    console.error("구글 스프레드시트 API 전송 에러:", err);
  });
}

// 개별 레코드를 구글 스프레드시트에 전송하는 헬퍼 함수
function saveRecordToServer(record) {
  if (!GAS_API_URL || GAS_API_URL.startsWith("YOUR_GAS")) {
    return Promise.reject("GAS_API_URL이 설정되지 않았습니다.");
  }
  
  return fetch(GAS_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain"
    },
    body: JSON.stringify({
      action: "addRecord",
      class: currentClass,
      record: record
    })
  })
  .then(res => res.json())
  .then(data => {
    if (data && data.success) {
      console.log(`${record.name} 학생 기록 서버 전송 성공 ✅`);
      return data;
    } else {
      throw new Error(data ? data.message : "서버 처리 에러");
    }
  });
}

// 미전송 기록들을 순차적으로 서버에 재전송하는 함수
let isRetrying = false;
function retryPendingRecords() {
  if (isRetrying || pendingRecords.length === 0) return;
  if (!GAS_API_URL || GAS_API_URL.startsWith("YOUR_GAS")) return;
  
  isRetrying = true;
  console.log(`미전송 감정 기록 ${pendingRecords.length}건 동기화 시도 중...`);
  
  const sendNext = () => {
    if (pendingRecords.length === 0) {
      isRetrying = false;
      saveLocal();
      // 대시보드 활성화 상태라면 차트와 테이블 다시 렌더링
      if (document.getElementById('page-dashboard').classList.contains('active')) {
        renderDashboard();
      }
      return;
    }
    
    const record = pendingRecords[0];
    saveRecordToServer(record)
      .then(() => {
        pendingRecords.shift(); // 전송 성공 시 큐에서 제거
        saveLocal();
        sendNext();
      })
      .catch(err => {
        console.error("미전송 기록 동기화 실패 (대기 예정):", err);
        isRetrying = false;
      });
  };
  
  sendNext();
}

function normalizeDateStr(str) {
  if (!str) return "";
  // ISO/UTC 날짜 문자열인 경우 (예: "2026-06-11T15:00:00.000Z") 로컬 시간대 기준으로 변환하여 KST 날짜 복원
  if (typeof str === 'string' && str.includes('T')) {
    try {
      const d = new Date(str);
      if (!isNaN(d.getTime())) {
        const y = d.getFullYear();
        let m = String(d.getMonth() + 1);
        let dateVal = String(d.getDate());
        if (m.length === 1) m = '0' + m;
        if (dateVal.length === 1) dateVal = '0' + dateVal;
        return `${y}-${m}-${dateVal}`;
      }
    } catch(e) {
      console.warn("ISO 날짜 변환 실패:", e);
    }
  }
  try {
    let clean = String(str).replace(/\./g, '-').replace(/\//g, '-').replace(/\s+/g, '');
    if (clean.endsWith('-')) {
      clean = clean.slice(0, -1);
    }
    const parts = clean.split('-');
    if (parts.length === 3) {
      let y = parts[0];
      let m = parts[1];
      let d = parts[2];
      if (m.length === 1) m = '0' + m;
      if (d.length === 1) d = '0' + d;
      return `${y}-${m}-${d}`;
    }
  } catch(e) {
    console.warn("날짜 정규화 실패:", str, e);
  }
  return String(str);
}

function normalizeTimeStr(str) {
  if (!str) return "";
  // ISO/UTC 시간 문자열인 경우 (예: "1899-12-30T01:44:02.000Z") 로컬 시간대 기준으로 보정하여 KST 시간 복원
  if (typeof str === 'string' && str.includes('T')) {
    try {
      const d = new Date(str);
      if (!isNaN(d.getTime())) {
        let h = String(d.getHours());
        let m = String(d.getMinutes());
        let s = String(d.getSeconds());
        if (h.length === 1) h = '0' + h;
        if (m.length === 1) m = '0' + m;
        if (s.length === 1) s = '0' + s;
        return `${h}:${m}:${s}`;
      }
    } catch(e) {
      console.warn("ISO 시간 변환 실패:", e);
    }
  }
  return String(str);
}

function load() {
  if (!currentClass) {
    updateClassDropdown();
    return;
  }
  // 1. 먼저 로컬 캐시 데이터를 즉시 로드 (사용자 경험 최적화)
  loadLocalOnly();
  
  if (!GAS_API_URL || GAS_API_URL.startsWith("YOUR_GAS")) {
    console.log("구글 스프레드시트 연동이 활성화되지 않았습니다. (GAS_API_URL 비어있음)");
    return;
  }
  
  // 2. 백그라운드에서 구글 스프레드시트의 최신 데이터를 가져옴 (해당 학급 매개변수 추가)
  fetch(GAS_API_URL + "?class=" + encodeURIComponent(currentClass))
  .then(res => res.json())
  .then(data => {
    if (data) {
      if (data.students) students = data.students;
      if (data.records) {
        // [정규화 및 타임존 보정 추가] 스프레드시트 날짜/시간을 로컬(KST) 표준으로 자동 변환
        const serverRecords = data.records.map(r => {
          r.date = normalizeDateStr(r.date);
          r.time = normalizeTimeStr(r.time);
          return r;
        });
        
        // 병합: 구글 시트 데이터와 로컬의 미전송(pending) 데이터를 ID 기준으로 결합하여 중복 제거
        const serverIds = new Set(serverRecords.map(r => Number(r.id)));
        const unsentRecords = pendingRecords.filter(r => !serverIds.has(Number(r.id)));
        
        records = [...serverRecords, ...unsentRecords];
        pendingRecords = unsentRecords; // 이미 서버에 들어간 기록은 보류 목록에서 해제
      }
      saveLocal(); // 서버 최신 정보와 병합된 데이터로 로컬 캐시 업데이트
      
      // 최신 정보로 렌더링 갱신
      if (students.length) {
        showStudentList();
      } else {
        document.getElementById('student-list-area').style.display = 'none';
        renderStudentList();
      }
      
      // 대시보드 통계 카드 및 차트 갱신
      if (typeof renderDashboard === 'function') {
        renderDashboard();
      }
      
      // '학생 개인 기록' 화면 활성화 시 버튼 그리드 및 통계 갱신
      if (typeof populateDetailButtons === 'function' && typeof renderStudentDetail === 'function') {
        populateDetailButtons();
        renderStudentDetail();
      }
      console.log(currentClass + " 학급 데이터를 스프레드시트와 동기화 및 병합했습니다. 📥");
      
      // 혹시 보내지 못한 로컬 감정 기록이 있으면 백그라운드 재전송 시도
      retryPendingRecords();
    }
  })
  .catch(err => {
    console.error("구글 스프레드시트 데이터 연동 에러:", err);
  });
}

function loadClassList() {
  if (!GAS_API_URL || GAS_API_URL.startsWith("YOUR_GAS")) {
    updateClassDropdown();
    return Promise.resolve(classes);
  }
  
  return fetch(GAS_API_URL + "?action=getClassList")
  .then(res => res.json())
  .then(data => {
    if (data && data.classes) {
      classes = data.classes;
      // 만약 currentClass가 가져온 classes 목록에 없으면 첫 번째 학급을 선택
      if (!classes.includes(currentClass)) {
        currentClass = classes[0];
        localStorage.setItem('mm_current_class', currentClass);
      }
      updateClassDropdown();
    }
    return classes;
  })
  .catch(err => {
    console.error("구글 학급 리스트 로드 실패:", err);
    updateClassDropdown();
    return classes;
  });
}

function updateClassDropdown() {
  const select = document.getElementById("class-select");
  if (!select) return;
  select.innerHTML = "";
  
  if (classes.length === 0) {
    const opt = document.createElement("option");
    opt.value = "";
    opt.textContent = "학급을 추가해 주세요";
    select.appendChild(opt);
    
    // 학급이 없을 때의 가이드 노출
    document.getElementById('student-list-area').style.display = 'none';
    if (document.querySelector('.upload-card')) {
      document.querySelector('.upload-card').style.display = 'none';
    }
    
    let noClassGuide = document.getElementById('no-class-guide');
    if (!noClassGuide) {
      noClassGuide = document.createElement('div');
      noClassGuide.id = 'no-class-guide';
      noClassGuide.className = 'upload-card';
      noClassGuide.innerHTML = `
        <h2>🏫 등록된 학급이 없습니다</h2>
        <p>상단의 [➕ 학급 추가] 버튼을 눌러 학년과 반을 입력하고 학급을 생성해 주세요.</p>
      `;
      document.getElementById('page-student').appendChild(noClassGuide);
    }
  } else {
    // 학급이 존재할 때 가이드 제거 및 복원
    const guide = document.getElementById('no-class-guide');
    if (guide) guide.remove();
    if (document.querySelector('.upload-card')) {
      document.querySelector('.upload-card').style.display = 'block';
    }
    
    classes.forEach(c => {
      const opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      if (c === currentClass) {
        opt.selected = true;
      }
      select.appendChild(opt);
    });
  }
  
  // 상단 로고 옆 학급 배지 갱신
  const badge = document.getElementById("current-class-badge");
  if (badge) {
    badge.textContent = currentClass || "미선택";
  }
}

function changeClass(className) {
  currentClass = className;
  localStorage.setItem('mm_current_class', className);
  selectedDetailStudentName = null; // 학급 변경 시 개별 학생 선택 상태 리셋
  
  // 1. 화면 갱신 (로컬 캐시 기준 우선 갱신)
  loadLocalOnly();
  
  // 2. 서버 데이터 비동기 로드
  load();
}

// ── INIT ──
currentClass = localStorage.getItem('mm_current_class') || "";
loadLocalOnly();
buildMoodMeter();
setTodayInputs();

const savedTheme = localStorage.getItem('mm_theme') || 'dark';
changeTheme(savedTheme);

loadClassList().then(() => {
  load();
});

function setTodayInputs() {
  const today = dateStr(new Date());
  document.getElementById('today-date').value = today;
  document.getElementById('dash-from').value = today;
  document.getElementById('dash-to').value = today;
}
function dateStr(d) {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}
function timeStr(d) { return d.toTimeString().slice(0,8); }

// ── EXCEL LOAD ──
function loadExcel(input) {
  const file = input.files[0]; if(!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const wb = XLSX.read(e.target.result, {type:'array'});
    const ws = wb.Sheets[wb.SheetNames[0]];
    const data = XLSX.utils.sheet_to_json(ws, {header:1});
    parseStudents(data);
  };
  reader.readAsArrayBuffer(file);
}

function parseStudents(data) {
  const rows = data.filter(r => r.length >= 2);
  const start = (rows[0] && isNaN(rows[0][0])) ? 1 : 0;
  students = rows.slice(start).map(r => ({
    num: String(r[0]||'').trim(),
    name: String(r[1]||'').trim(),
    gender: String(r[2]||'').trim()
  })).filter(s => s.name);
  save();
  showStudentList();
}

function downloadTemplate() {
  const rows = [['번호', '이름', '성별']];
  const ws = XLSX.utils.aoa_to_sheet(rows);
  ws['!cols'] = [{wch:15}, {wch:20}, {wch:15}];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, '명단양식');
  XLSX.writeFile(wb, '학생명단_양식.xlsx');
}

function showStudentList() {
  document.getElementById('student-list-area').style.display = 'block';
  renderStudentList();
  populateDetailButtons();
}

function renderStudentList() {
  const dateFilter = document.getElementById('today-date').value;
  const grid = document.getElementById('student-grid');
  grid.innerHTML = '';
  
  // 위기 학생 목록 감지
  const crisisList = detectCrisisStudents();
  const crisisNames = crisisList.map(c => c.student.name);

  students.forEach(s => {
    const done = records.some(r => r.name === s.name && r.date === dateFilter);
    const isCrisis = crisisNames.includes(s.name);
    
    const btn = document.createElement('div');
    btn.className = 'student-btn' + (done ? ' checked-today' : '') + (isCrisis ? ' crisis-student' : '');
    btn.innerHTML = `<div class="num">${s.num}번</div><div class="name">${s.name}</div><div class="gender">${s.gender}</div>`;
    btn.onclick = () => { if(!done) selectStudent(s); else showToastMsg(`${s.name} 학생은 오늘 이미 기록했어요!`, '#e67e22'); };
    grid.appendChild(btn);
  });
}

function resetTodayDate() {
  document.getElementById('today-date').value = dateStr(new Date());
  renderStudentList();
}

function selectStudent(s) {
  selectedStudent = s;
  document.getElementById('mood-student-name').textContent = s.name + ' 학생';
  showPage('mood');
}


function lerpColor(c1, c2, t) {
  const r = Math.round(c1[0] + (c2[0]-c1[0]) * t);
  const g = Math.round(c1[1] + (c2[1]-c1[1]) * t);
  const b = Math.round(c1[2] + (c2[2]-c1[2]) * t);
  return `rgb(${r},${g},${b})`;
}

function buildMoodMeter() {
  const grid = document.getElementById('mood-grid');
  grid.innerHTML = '';
  [['red','q-red'],['yellow','q-yellow'],['blue','q-blue'],['green','q-green']].forEach(([q,cls]) => {
    const quad = document.createElement('div');
    quad.className = 'quadrant';
    const inner = document.createElement('div');
    inner.className = 'quadrant-inner ' + cls;
    const {inner: cIn, outer: cOut} = Q_GRAD[q];
    MOODS[q].forEach((row, ri) => {
      row.forEach((mood, ci) => {
        const cell = document.createElement('div');
        cell.className = 'mood-cell';
        // dist: 1=중심(inner색), 0=바깥(outer색)
        const dist = Q_CENTER_EDGE[q](ri, ci);
        // t=0 → inner(중심 밝음), t=1 → outer(바깥 어두움)
        const t = 1 - dist;
        cell.style.background = lerpColor(cIn, cOut, t);
        cell.innerHTML = `<div class="kr">${mood.kr}</div><div class="en">${mood.en}</div>`;
        cell.onclick = () => recordMood(q, mood.kr, mood.en);
        inner.appendChild(cell);
      });
    });
    quad.appendChild(inner);
    grid.appendChild(quad);
  });
}

function recordMood(quadrant, kr, en) {
  if(!selectedStudent) return;
  const now = new Date();
  const record = {
    id: Date.now(),
    date: dateStr(now),
    time: timeStr(now),
    studentNum: selectedStudent.num,
    name: selectedStudent.name,
    gender: selectedStudent.gender,
    quadrant, kr, en
  };
  
  // 로컬 메모리 및 로컬 캐시에 즉각 추가하여 딜레이 방지
  records.push(record);
  pendingRecords.push(record);
  saveLocal();
  
  showToastMsg(`${selectedStudent.name}: "${kr}" 기록 완료! 😊`, '#2ecc71');
  
  // 백그라운드 비동기 구글 스프레드시트 전송 시도
  retryPendingRecords();
  
  setTimeout(() => {
    showPage('student');
    renderStudentList();
  }, 1200);
}

function showToastMsg(msg, color='#2ecc71') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.style.background = color;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 1800);
}

// ── PAGE NAV ──
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
  document.getElementById('page-'+name).classList.add('active');
  document.getElementById('nav-'+name)?.classList.add('active');
  if(name==='dashboard') { setDashToday(); renderDashboard(); }
  if(name==='student-detail') { populateDetailButtons(); renderStudentDetail(); }
}

// ── DASHBOARD ──
function getFilteredRecords() {
  const from = document.getElementById('dash-from').value;
  const to = document.getElementById('dash-to').value;
  return records.filter(r => (!from || r.date >= from) && (!to || r.date <= to));
}

function setDashToday() { const t=dateStr(new Date()); document.getElementById('dash-from').value=t; document.getElementById('dash-to').value=t; renderDashboard(); }
function setDashWeek() { const t=new Date(); const f=new Date(t); f.setDate(f.getDate()-6); document.getElementById('dash-from').value=dateStr(f); document.getElementById('dash-to').value=dateStr(t); renderDashboard(); }
function setDashAll() { document.getElementById('dash-from').value=''; document.getElementById('dash-to').value=''; renderDashboard(); }

function renderDashboard() {
  const recs = getFilteredRecords();
  const cnt = q => recs.filter(r=>r.quadrant===q).length;
  document.getElementById('stat-red').textContent = cnt('red');
  document.getElementById('stat-yellow').textContent = cnt('yellow');
  document.getElementById('stat-blue').textContent = cnt('blue');
  document.getElementById('stat-green').textContent = cnt('green');
  drawChartQuadrant(recs);
  drawChartTrend(recs);
  drawChartTop(recs);
  renderAllTable(recs);
  
  // 위기 학생 대시보드 경보 패널 연동
  updateCrisisDashboardPanel();
}

function drawChartQuadrant(recs) {
  if (chartQ && typeof chartQ.destroy === 'function') {
    try { chartQ.destroy(); } catch(e) {}
    chartQ = null;
  }
  if (!recs || recs.length === 0) return;
  const ctx = document.getElementById('chartQuadrant').getContext('2d');
  const themeSettings = getChartThemeSettings();
  try {
    chartQ = new Chart(ctx, {
      type:'doughnut',
      data:{ labels:['빨강','노랑','파랑','초록'], datasets:[{ data:[recs.filter(r=>r.quadrant==='red').length, recs.filter(r=>r.quadrant==='yellow').length, recs.filter(r=>r.quadrant==='blue').length, recs.filter(r=>r.quadrant==='green').length], backgroundColor:['#e74c3c','#f39c12','#3498db','#2ecc71'], borderWidth:0 }] },
      options:{ plugins:{ legend:{ labels:{ color:themeSettings.textColor, font:{size:12} } } }, cutout:'60%' }
    });
  } catch(e) {
    console.error("chartQ creation error:", e);
  }
}

function drawChartTrend(recs) {
  if (chartT && typeof chartT.destroy === 'function') {
    try { chartT.destroy(); } catch(e) {}
    chartT = null;
  }
  if (!recs || recs.length === 0) return;
  const byDate = {};
  recs.forEach(r => { if(!byDate[r.date]) byDate[r.date]={red:0,yellow:0,blue:0,green:0}; byDate[r.date][r.quadrant]++; });
  const dates = Object.keys(byDate).sort();
  const ctx = document.getElementById('chartTrend').getContext('2d');
  const themeSettings = getChartThemeSettings();
  try {
    chartT = new Chart(ctx, {
      type:'bar',
      data:{ labels:dates, datasets:[
        {label:'빨강',data:dates.map(d=>byDate[d].red),backgroundColor:'#e74c3c'},
        {label:'노랑',data:dates.map(d=>byDate[d].yellow),backgroundColor:'#f39c12'},
        {label:'파랑',data:dates.map(d=>byDate[d].blue),backgroundColor:'#3498db'},
        {label:'초록',data:dates.map(d=>byDate[d].green),backgroundColor:'#2ecc71'},
      ]},
      options:{ plugins:{ legend:{ labels:{ color:themeSettings.textColor, font:{size:11} } } }, scales:{ x:{ stacked:true, ticks:{color:themeSettings.textColor, font:{size:11}}, grid:{color:themeSettings.gridColor} }, y:{ stacked:true, ticks:{color:themeSettings.textColor, font:{size:11}}, grid:{color:themeSettings.gridColor} } } }
    });
  } catch(e) {
    console.error("chartT creation error:", e);
  }
}

function drawChartTop(recs) {
  if (chartTop && typeof chartTop.destroy === 'function') {
    try { chartTop.destroy(); } catch(e) {}
    chartTop = null;
  }
  if (!recs || recs.length === 0) return;
  const cnt = {};
  recs.forEach(r => { const k=r.kr+'('+r.quadrant+')'; cnt[k]=(cnt[k]||{n:0,q:r.quadrant,kr:r.kr}); cnt[k].n++; });
  const sorted = Object.values(cnt).sort((a,b)=>b.n-a.n).slice(0,10);
  const ctx = document.getElementById('chartTop').getContext('2d');
  const themeSettings = getChartThemeSettings();
  try {
    chartTop = new Chart(ctx, {
      type:'bar',
      data:{ labels:sorted.map(x=>x.kr), datasets:[{ data:sorted.map(x=>x.n), backgroundColor:sorted.map(x=>Q_COLORS[x.q]), borderRadius:4 }] },
      options:{ indexAxis:'y', plugins:{ legend:{display:false} }, scales:{ x:{ ticks:{color:themeSettings.textColor, font:{size:11}}, grid:{color:themeSettings.gridColor} }, y:{ ticks:{color:themeSettings.textColor, font:{size:12}}, grid:{display:false} } } }
    });
  } catch(e) {
    console.error("chartTop creation error:", e);
  }
}

function renderAllTable(recs) {
  const el = document.getElementById('all-records-table');
  if(!recs.length) { el.innerHTML = '<div class="empty-state">기록이 없습니다.</div>'; return; }
  const sorted = [...recs].sort((a,b)=>b.id-a.id);
  el.innerHTML = `<table><thead><tr><th>날짜</th><th>시간</th><th>번호</th><th>이름</th><th>성별</th><th>감정</th><th>구역</th></tr></thead><tbody>${sorted.map(r=>`<tr><td>${r.date}</td><td>${r.time}</td><td>${r.studentNum}</td><td>${r.name}</td><td>${r.gender}</td><td>${r.kr}</td><td><span class="badge badge-${r.quadrant}">${Q_LABELS[r.quadrant]}</span></td></tr>`).join('')}</tbody></table>`;
}

function exportExcel() {
  const rows = [['날짜','시간','번호','이름','성별','감정(한국어)','감정(영어)','구역']];
  [...records].sort((a,b)=>a.date.localeCompare(b.date)||a.time.localeCompare(b.time))
    .forEach(r => rows.push([r.date, r.time, r.studentNum, r.name, r.gender, r.kr, r.en, Q_LABELS[r.quadrant]]));
  const ws = XLSX.utils.aoa_to_sheet(rows);
  ws['!cols'] = [{wch:12},{wch:10},{wch:6},{wch:10},{wch:6},{wch:16},{wch:16},{wch:8}];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, '전체기록');
  XLSX.writeFile(wb, '나의감정온도계_전체기록_' + dateStr(new Date()) + '.xlsx');
}

// ── STUDENT DETAIL ──
function populateDetailButtons() {
  try {
    const container = document.getElementById('detail-student-buttons');
    if (!container) return;
    container.innerHTML = '';
    
    if (students.length === 0) {
      container.innerHTML = '<div class="empty-state" style="padding: 10px;">등록된 학생이 없습니다. 먼저 명단을 등록해 주세요.</div>';
      return;
    }
    
    students.forEach(s => {
      const btn = document.createElement('div');
      btn.className = 'student-btn' + (selectedDetailStudentName === s.name ? ' selected' : '');
      btn.id = 'detail-btn-' + s.name;
      btn.innerHTML = `<div class="num">${s.num}번</div><div class="name" style="font-size:16px;">${s.name}</div>`;
      btn.onclick = () => selectDetailStudent(s.name);
      container.appendChild(btn);
    });
  } catch (error) {
    alert("학생 버튼 생성 중 오류 발생: " + error.message + "\n" + error.stack);
  }
}

function selectDetailStudent(name) {
  try {
    selectedDetailStudentName = name;
    document.querySelectorAll('#detail-student-buttons .student-btn').forEach(btn => {
      btn.classList.remove('selected');
    });
    const activeBtn = document.getElementById('detail-btn-' + name);
    if (activeBtn) {
      activeBtn.classList.add('selected');
    }
    renderStudentDetail(name);
  } catch (error) {
    alert("학생 선택 중 오류 발생: " + error.message);
  }
}

function renderStudentDetail(name) {
  try {
    if (!name) name = selectedDetailStudentName;
    const el = document.getElementById('student-detail-content');
    if (!name) { el.innerHTML = '<div class="empty-state">조회할 학생을 선택해 주세요.</div>'; return; }
    
    selectedDetailStudentName = name;
    
    const recs = records.filter(r=>r.name===name).sort((a,b)=>b.id-a.id);
    if(!recs.length) { el.innerHTML='<div class="empty-state">기록이 없습니다.</div>'; return; }
    
    // 위기 학생 검사
    const crisisList = detectCrisisStudents();
    const isCrisis = crisisList.some(c => c.student.name === name);
    const crisisBanner = isCrisis ? `
      <div style="background: rgba(231, 76, 60, 0.12); border-left: 4px solid #e74c3c; padding: 12px 16px; border-radius: 4px; margin-bottom: 16px; color: #fff; font-size: 13px; line-height: 1.5;">
        <strong>⚠️ 정서 위기 감지:</strong> 이 학생은 최근 3회 등교일 연속으로 부정적 감정(빨강/파랑 구역)을 기록했습니다. 면밀한 상담 및 감정적 지지가 적극 권장됩니다.
      </div>
    ` : '';

    el.innerHTML = `
      ${crisisBanner}
      <!-- Date Filter for Student Detail -->
      <div class="date-filter class-selector-bar" style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: var(--radius); padding: 12px 20px; display: flex; align-items: center; justify-content: flex-start; gap: 12px; margin-bottom: 16px; flex-wrap: wrap;">
        <label style="color: rgba(255,255,255,0.6); font-size: 13px; font-weight: 600;">📅 조회 기간:</label>
        <input type="date" id="detail-from" onchange="filterStudentDetail()" style="background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.15); border-radius: 6px; color: #fff; padding: 5px 8px; font-size: 12px;">
        <span style="color:rgba(255,255,255,0.4);">~</span>
        <input type="date" id="detail-to" onchange="filterStudentDetail()" style="background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.15); border-radius: 6px; color: #fff; padding: 5px 8px; font-size: 12px;">
        <button class="btn btn-secondary" style="padding:5px 12px; font-size:12px; margin-left: 8px;" onclick="setDetailPeriod('today')">오늘</button>
        <button class="btn btn-secondary" style="padding:5px 12px; font-size:12px;" onclick="setDetailPeriod('week')">최근 7일</button>
        <button class="btn btn-secondary" style="padding:5px 12px; font-size:12px;" onclick="setDetailPeriod('month')">최근 30일</button>
        <button class="btn btn-secondary" style="padding:5px 12px; font-size:12px;" onclick="setDetailPeriod('all')">전체</button>
      </div>

      <!-- Stats Grid -->
      <div class="stats-grid" id="detail-stats-grid" style="margin-bottom:16px;"></div>

      <!-- Chart Card -->
      <div class="chart-card" style="margin-bottom:16px;">
        <h3>${name} 학생 구역별 분포</h3>
        <canvas id="chartStudentQ" height="160"></canvas>
      </div>

      <!-- Counseling Guidance Report Card -->
      <div class="guidance-report-card" id="detail-guidance-card"></div>

      <!-- Actions and Records Table -->
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; flex-wrap:wrap; gap:8px;">
        <div class="section-title" id="detail-table-title" style="margin:0;">${name} 학생 기록</div>
        <div style="display:flex; gap:8px;" id="detail-actions-area">
          <button class="btn btn-green" style="padding:6px 14px; font-size:12px;" onclick="window.print()">🖨️ 인쇄</button>
          <button class="btn btn-primary" style="padding:6px 14px; font-size:12px;" onclick="exportStudentExcel('${name}')">📊 엑셀 저장</button>
          <button class="btn btn-danger" style="padding:6px 14px; font-size:12px;" onclick="deleteStudentRecords('${name}')">🗑️ 기록 삭제</button>
        </div>
      </div>
      <div id="detail-table-area"></div>
    `;

    // Apply theme settings for date inputs if Apple or Light theme
    const isLight = document.body.classList.contains('theme-light');
    const isApple = document.body.classList.contains('theme-apple');
    const isPastel = document.body.classList.contains('theme-pastel');
    if (isLight || isApple || isPastel) {
      const inputs = [document.getElementById('detail-from'), document.getElementById('detail-to')];
      inputs.forEach(inp => {
        if (inp) {
          if (isLight) {
            inp.style.background = '#ffffff';
            inp.style.border = '1px solid #cbd5e1';
            inp.style.color = '#1e293b';
          } else if (isPastel) {
            inp.style.background = '#ffffff';
            inp.style.border = '2px solid #3c1e1e';
            inp.style.borderRadius = '10px';
            inp.style.color = '#3c1e1e';
          } else if (isApple) {
            inp.style.background = '#e8e8ed';
            inp.style.border = 'none';
            inp.style.color = '#1d1d1f';
            inp.style.borderRadius = '8px';
          }
        }
      });
    }

    setDetailPeriod('all');

  } catch (error) {
    alert("개별 기록 조회 중 오류 발생: " + error.message);
  }
}

function setDetailPeriod(period) {
  const today = new Date();
  let fromDate = "";
  let toDate = dateStr(today);
  
  if (period === 'today') {
    fromDate = dateStr(today);
  } else if (period === 'week') {
    const d = new Date(today);
    d.setDate(d.getDate() - 6);
    fromDate = dateStr(d);
  } else if (period === 'month') {
    const d = new Date(today);
    d.setDate(d.getDate() - 29);
    fromDate = dateStr(d);
  } else {
    fromDate = ""; // All
    toDate = "";
  }
  
  const detailFromInput = document.getElementById('detail-from');
  const detailToInput = document.getElementById('detail-to');
  if (detailFromInput) detailFromInput.value = fromDate;
  if (detailToInput) detailToInput.value = toDate;
  
  filterStudentDetail();
}

function filterStudentDetail() {
  const name = selectedDetailStudentName;
  if (!name) return;
  
  const fromInput = document.getElementById('detail-from');
  const toInput = document.getElementById('detail-to');
  const from = fromInput ? fromInput.value : "";
  const to = toInput ? toInput.value : "";
  
  const recs = records.filter(r => r.name === name);
  const filteredRecs = recs.filter(r => (!from || r.date >= from) && (!to || r.date <= to)).sort((a,b)=>b.id-a.id);
  
  // 1. Update stats grid
  const cnt = {red:0,yellow:0,blue:0,green:0};
  filteredRecs.forEach(r=>cnt[r.quadrant]++);
  
  const statsGrid = document.getElementById('detail-stats-grid');
  if (statsGrid) {
    statsGrid.innerHTML = `
      <div class="stat-card red"><div class="val">${cnt.red}</div><div class="lbl">빨강</div></div>
      <div class="stat-card yellow"><div class="val">${cnt.yellow}</div><div class="lbl">노랑</div></div>
      <div class="stat-card blue"><div class="val">${cnt.blue}</div><div class="lbl">파랑</div></div>
      <div class="stat-card green"><div class="val">${cnt.green}</div><div class="lbl">초록</div></div>
    `;
  }
  
  // 2. Redraw chart
  if (chartStudentQInstance && typeof chartStudentQInstance.destroy === 'function') {
    try { chartStudentQInstance.destroy(); } catch(e) {}
    chartStudentQInstance = null;
  }
  
  const ctx = document.getElementById('chartStudentQ')?.getContext('2d');
  const themeSettings = getChartThemeSettings();
  if (ctx && filteredRecs.length > 0) {
    try {
      chartStudentQInstance = new Chart(ctx, {
        type:'bar',
        data:{ 
          labels:filteredRecs.map(r=>r.date+' '+r.time.slice(0,5)), 
          datasets:[{ 
            data:filteredRecs.map(r=>({red:1,yellow:2,blue:3,green:4}[r.quadrant])), 
            backgroundColor:filteredRecs.map(r=>Q_COLORS[r.quadrant]), 
            borderRadius:4 
          }] 
        },
        options:{ 
          plugins:{legend:{display:false}}, 
          scales:{ 
            x:{ticks:{color:themeSettings.textColor,font:{size:9},maxRotation:45},grid:{color:themeSettings.gridColor}}, 
            y:{display:false} 
          } 
        }
      });
    } catch(e) {
      console.error("chartStudentQ creation error:", e);
    }
  }
  
  // 3. Render Guidance Report
  const guidanceCard = document.getElementById('detail-guidance-card');
  if (guidanceCard) {
    guidanceCard.innerHTML = generateGuidanceReport(name, filteredRecs);
  }
  
  // 4. Update title and records table
  const tableTitle = document.getElementById('detail-table-title');
  if (tableTitle) {
    tableTitle.textContent = `${name} 학생 기록 (${filteredRecs.length}건)`;
  }
  
  const tableArea = document.getElementById('detail-table-area');
  if (tableArea) {
    if (filteredRecs.length === 0) {
      tableArea.innerHTML = '<div class="empty-state" style="padding: 20px;">선택한 기간 동안 기록이 없습니다.</div>';
    } else {
      tableArea.innerHTML = `
        <table>
          <thead>
            <tr>
              <th>날짜</th>
              <th>시간</th>
              <th>감정</th>
              <th>구역</th>
            </tr>
          </thead>
          <tbody>
            ${filteredRecs.map(r=>`<tr><td>${r.date}</td><td>${r.time}</td><td>${r.kr} (${r.en})</td><td><span class="badge badge-${r.quadrant}">${Q_LABELS[r.quadrant]}</span></td></tr>`).join('')}
          </tbody>
        </table>
      `;
    }
  }
}

function generateGuidanceReport(name, filteredRecs) {
  const cnt = { red: 0, yellow: 0, blue: 0, green: 0 };
  filteredRecs.forEach(r => cnt[r.quadrant]++);
  const total = filteredRecs.length;
  
  if (total === 0) {
    return `
      <div class="empty-state" style="padding: 20px;">선택한 기간 동안 기록된 감정 데이터가 없어 보고서를 생성할 수 없습니다.</div>
    `;
  }
  
  const redPct = Math.round((cnt.red / total) * 100);
  const yellowPct = Math.round((cnt.yellow / total) * 100);
  const bluePct = Math.round((cnt.blue / total) * 100);
  const greenPct = Math.round((cnt.green / total) * 100);
  
  let dominant = 'green';
  let maxCount = cnt.green;
  
  ['red', 'yellow', 'blue'].forEach(q => {
    if (cnt[q] > maxCount) {
      maxCount = cnt[q];
      dominant = q;
    }
  });
  
  let isMixed = false;
  const sortedCounts = Object.values(cnt).sort((a,b)=>b-a);
  if (sortedCounts[0] === sortedCounts[1] || (sortedCounts[0] / total) < 0.35) {
    isMixed = true;
    dominant = 'mixed';
  }
  
  const profiles = {
    red: {
      color: '#e74c3c',
      label: '빨강 구역 우세형 (스트레스·분노·불안·초조)',
      summary: `주로 높은 에너지와 불쾌 정서(스트레스, 분노, 불안 등)를 많이 경험하고 있습니다. 심리적으로 긴장도가 높고 외부 자극에 예민하게 반응할 수 있는 상태입니다.`,
      observation: [
        '사소한 지적이나 친구 간 의견 대립에 예민하거나 공격적으로 반응할 수 있습니다.',
        '주의 집중이 흩어지고 충동적인 언행(불쑥 말하기, 감정 폭발)을 보일 수 있습니다.',
        '예상치 못한 규칙이나 환경 변화에 대해 과도한 당황과 불안감을 표출할 수 있습니다.'
      ],
      teacher: [
        '<strong>감정 안정 공간 제공:</strong> 감정이 고조되었을 때 즉시 훈육하기보다는 잠시 물을 마시러 가게 하거나 교실 내 조용한 곳에서 스스로 감정을 가라앉힐 수 있는 시간(Time-out)을 제공해 주세요.',
        '<strong>1대1 수용적 대화:</strong> 대화 시 잘잘못을 바로 따지기보다 "지금 화가 많이 난 것 같구나" 하며 감정을 먼저 수용해 준 뒤, 차분해졌을 때 행동 지도를 진행해 주세요.',
        '<strong>학급 차원의 긴장 완화:</strong> 긴장과 스트레스를 해소하기 위해 학급 전체가 함께할 수 있는 가벼운 심호흡이나 스트레칭을 정기적으로 실시하는 것이 도움이 됩니다.'
      ],
      parent: [
        '<strong>신체적 휴식과 수면 확보:</strong> 누적된 피로가 감정적 폭발로 이어지기 쉬우므로 양질의 수면과 균형 잡힌 식사 환경을 만들어 주세요.',
        '<strong>비심판적 경청:</strong> 아이가 학교생활의 스트레스나 불만을 털어놓을 때 다그치거나 섣불리 훈계하지 마시고, 끝까지 속마음을 듣고 공감해 주는 자세가 필요합니다.',
        '<strong>말을 통한 표현 훈련:</strong> 화가 날 때 신체적 리액션이나 소리를 지르는 대신 "지금 스트레스 지수가 너무 높아서 힘들어요"라고 말로 조근조근 표현하는 연습을 함께해 주세요.'
      ]
    },
    yellow: {
      color: '#f39c12',
      label: '노랑 구역 우세형 (활기참·기쁨·자신감)',
      summary: `높은 에너지와 유쾌 정서(기쁨, 활기참, 자신감 등)를 높은 빈도로 보이고 있습니다. 전반적으로 활력이 넘치고 긍정적인 정서 상태를 유지하고 있습니다.`,
      observation: [
        '학급 활동에 자발적이고 주도적으로 임하며 수업 분위기를 밝게 만듭니다.',
        '에너지가 넘치는 나머지 때로 다소 산만하거나 지나치게 장난스러운 모습을 보일 수 있습니다.',
        '자신의 기분이 너무 좋은 상태에서 상대적으로 주변 친구들의 침체된 감정을 읽지 못하는 경우가 있습니다.'
      ],
      teacher: [
        '<strong>건설적 에너지 승화:</strong> 학급 도우미, 칭찬 릴레이 리더, 모둠 활동 리더 등 긍정적 에너지를 생산적으로 쏟을 수 있는 역할을 부여해 주세요.',
        '<strong>조율과 배려 피드백:</strong> 기분이 고조되었을 때 주변 친구들의 반응과 수업 진행 상태를 살필 수 있도록 지도하며, 타인의 정서에 공감하는 기회를 유도해 주세요.',
        '<strong>지속적 성취 격려:</strong> 아이의 밝고 적극적인 시도들을 격려함으로써 학급의 정서적 활력소 역할을 안정적으로 수행할 수 있게 지지합니다.'
      ],
      parent: [
        '<strong>적극적인 정서 공감:</strong> 아이가 학교에서 겪은 재미있고 기쁜 일을 말할 때 함께 웃으며 아낌없이 호응해 주세요.',
        '<strong>규칙 준수와 경계 인지:</strong> 유쾌함 속에서도 약속과 안전 규칙을 준수하고, 장난과 배려 사이의 경계를 명확하게 배울 수 있도록 대화해 주세요.',
        '<strong>차분한 몰입 시간 마련:</strong> 넘치는 에너지를 고르게 분산시키고 집중력을 기를 수 있도록 조용히 책을 읽거나 차분하게 취미 활동을 하는 시간을 가정에서 가져봅니다.'
      ]
    },
    blue: {
      color: '#3498db',
      label: '파랑 구역 우세형 (우울·피로·무기력·슬픔)',
      summary: `주로 낮은 에너지와 불쾌 정서(피로, 우울, 무기력, 슬픔 등)를 자주 경험하고 있습니다. 정서적인 피로 누적이나 자존감 및 학업 동기 저하 상태일 수 있습니다.`,
      observation: [
        '학급이나 수업 활동 참여에 활기가 부족하고 쉽게 피로를 호소하거나 엎드려 있습니다.',
        '발표를 주저하고 대답 소리가 작아지는 등 전반적으로 소극적이고 기가 죽어 보일 수 있습니다.',
        '또래 집단과의 어울림을 피하고 홀로 고립되어 지내는 모습이 자주 관찰될 수 있습니다.'
      ],
      teacher: [
        '<strong>작은 성공 경험 제공:</strong> "선생님 교재 좀 들어줄래?", "칠판 정리를 도와줘서 고마워" 등 즉각 수행 가능하고 성공할 수 있는 역할을 주어 소속감과 성취감을 보강해 줍니다.',
        '<strong>소외감 방지와 관심 표명:</strong> 눈이 마주칠 때 부드럽게 웃어주시거나 사소한 긍정적 변화(안경, 양말 등)를 언급하며 늘 지켜보고 지지하고 있음을 전달해 주세요.',
        '<strong>점진적인 활동 유도:</strong> 발표나 강도 높은 협동 활동을 강요하기보다, 가벼운 대화와 소규모 모둠 내 보조 역할부터 조심스럽게 시작하도록 지원합니다.'
      ],
      parent: [
        '<strong>신체 건강 상태 점검:</strong> 식사량이 갑자기 줄었거나, 늦은 밤까지 스마트폰을 보며 수면 패턴이 흐트러지지 않았는지 확인해 정서 안정의 기초를 마련해 주세요.',
        '<strong>조건 없는 지지와 신뢰:</strong> 학업 결과에 연연하기보다 "네가 힘들어할 때 언제든 엄마 아빠에게 와서 쉴 수 있어"라는 전폭적인 수용을 통해 심리적 회복탄력성을 높여 주세요.',
        '<strong>소박한 야외 동반 활동:</strong> 억지로 무언가를 해내려 하기보다 자녀와 가벼운 동네 산책(하루 15분 이상 햇빛 받기)이나 맛있는 간식을 함께 먹는 등의 일상 밀착형 치유를 시도해 주세요.'
      ]
    },
    green: {
      color: '#2ecc71',
      label: '초록 구역 우세형 (안정·평온·차분함)',
      summary: `주로 낮은 에너지와 유쾌 정서(차분함, 평온함, 만족 등)가 우세합니다. 마음이 안정되어 있으며 학업 및 학급 공동체 생활에 평화롭게 몰입하기 좋은 정서적 토양을 갖추고 있습니다.`,
      observation: [
        '수업 시간 동안 차분하고 진지한 집중과 경청의 자세를 보입니다.',
        '교우 관계에서 갈등 상황이 발생해도 감정적으로 휩쓸리지 않고 차분하게 문제를 조정하려 노력합니다.',
        '학급의 소동 속에서도 평온함을 잃지 않으며 주변 친구들에게 은연중에 심리적 안정감을 제공합니다.'
      ],
      teacher: [
        '<strong>차분한 학습 몰입 환경 제공:</strong> 학구적인 지적 탐구나 자기 주도적 학습, 편안한 독서 등을 진행할 수 있는 물리적/정서적 여건을 지켜봐 줍니다.',
        '<strong>성실함에 대한 피드백:</strong> 정서적 충돌이나 문제가 드러나지 않아 방치되기 쉽습니다. "묵묵히 네 자리를 지키며 친구들을 챙겨줘서 정말 고맙다"와 같이 개별적인 지지와 가치 인정을 정기적으로 전달해 주세요.'
      ],
      parent: [
        '<strong>가정 내 평온한 루틴 유지:</strong> 가정 내에서도 너무 조급하거나 재촉하는 분위기 대신, 마음을 차분히 정리할 수 있는 평화로운 대화 시간을 가져 보세요.',
        '<strong>내면 고민의 미세 관찰:</strong> 겉보기엔 늘 괜찮아 보여서 혼자서 고민을 삭히고 있을 가능성도 있습니다. 부드러운 분위기 속에서 "요즘 고민이나 혼자서 품고 있는 마음 얘기는 없니?" 하고 마음을 조용히 열어 주는 기회를 갖는 것이 좋습니다.'
      ]
    },
    mixed: {
      color: '#f1c40f',
      label: '복합 정서형 (유연한 감정 상태·기분 변화 존재)',
      summary: `특정 한 가지 감정 구역에 고착되지 않고 빨강, 노랑, 파랑, 초록의 다양한 스펙트럼이 고르게 관찰됩니다. 대체로 일상의 자극에 능동적으로 반응하는 건강한 정서 회복 능력이 있으나 상황에 따른 기분 변화(무드 스윙)가 동반될 수 있습니다.`,
      observation: [
        '학급 상황이나 시간대(요일, 교시 등)에 따라 감정 상태가 역동적으로 변화합니다.',
        '기분이 좋을 때와 피로할 때 교실에서 나타나는 리액션과 상호작용 강도의 편차가 뚜렷할 수 있습니다.',
        '대체로 큰 문제 없이 지내지만 스스로의 정서 조절 한계를 넘어설 때 과도기적인 정서 요동을 겪을 수 있습니다.'
      ],
      teacher: [
        '<strong>감정 흐름 모니터링:</strong> 기분이 나빠지거나 급격히 무기력해지는 특정한 학급 자극이나 시간대가 있는지 꼼꼼히 관찰하여 대처할 수 있도록 도와주세요.',
        '<strong>정서 조절 인지 돕기:</strong> 아이에게 "오늘 네 감정 온도계는 어떤 상태인 것 같니?"라고 물어보고, 자신의 감정을 한 걸음 뒤에서 객관화하여 조절할 수 있도록 대화로 피드백을 주세요.'
      ],
      parent: [
        '<strong>생활 리듬의 일정성 제공:</strong> 정서가 수시로 흔들리지 않도록 일정한 시간대의 식사, 규칙적인 취침 및 기상 습관을 다져 주어 내적 항상성을 키워 줍니다.',
        '<strong>단단한 부모의 태도:</strong> 자녀의 감정적 널뛰기에 부모가 일희일비하여 맞대응하지 않고, 자녀의 감정 기복을 단단하게 다독여 주는 정서적 닻(Anchor) 역할을 해 주어야 합니다.'
      ]
    }
  };
  
  const profile = profiles[dominant];
  
  return `
    <div class="guidance-report-header">
      <div class="guidance-report-title">📋 ${name} 학생 개인별 생활지도 및 상담 보고서</div>
      <div class="guidance-report-meta">분석 데이터 수: <strong>${total}건</strong></div>
    </div>
    
    <div class="guidance-summary-box q-${dominant}">
      <div style="font-size: 17px; font-weight: 800; color: ${profile.color}; margin-bottom: 6px; font-family:'Nanum Square Round', sans-serif;">
        정서 특징: ${profile.label}
      </div>
      <div style="font-size: 15px; line-height: 1.5; color: inherit;">
        ${profile.summary}
      </div>
    </div>
    
    <div class="guidance-sections">
      <div class="guidance-section">
        <h4>👁️ 학급 생활 관찰 포인트</h4>
        <ul>
          ${profile.observation.map(li => `<li>${li}</li>`).join('')}
        </ul>
      </div>
      <div class="guidance-section">
        <h4>🏫 교사용 지도 방안 (학교)</h4>
        <ul>
          ${profile.teacher.map(li => `<li>${li}</li>`).join('')}
        </ul>
      </div>
      <div class="guidance-section">
        <h4>🏠 학부모 연계 가이드 (가정)</h4>
        <ul>
          ${profile.parent.map(li => `<li>${li}</li>`).join('')}
        </ul>
      </div>
    </div>
  `;
}

function exportStudentExcel(name) {
  const recs = [...records.filter(r=>r.name===name)].sort((a,b)=>a.date.localeCompare(b.date)||a.time.localeCompare(b.time));
  const rows = [['날짜','시간','감정(한국어)','감정(영어)','구역']];
  recs.forEach(r => rows.push([r.date, r.time, r.kr, r.en, Q_LABELS[r.quadrant]]));
  const ws = XLSX.utils.aoa_to_sheet(rows);
  ws['!cols'] = [{wch:12},{wch:10},{wch:16},{wch:16},{wch:8}];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, name);
  XLSX.writeFile(wb, `나의감정온도계_${name}_${dateStr(new Date())}.xlsx`);
}

function deleteStudentRecords(name) {
  if(!confirm(`${name} 학생의 모든 기록을 삭제할까요?\n이 작업은 되돌릴 수 없습니다.`)) return;
  
  // 1. 로컬 상태 즉시 반영
  records = records.filter(r=>r.name!==name);
  pendingRecords = pendingRecords.filter(r=>r.name!==name);
  saveLocal();
  renderStudentDetail();
  showToastMsg(`${name} 학생 기록이 로컬에서 삭제되었습니다.`, '#e74c3c');
  
  // 2. 서버 연동
  if (!GAS_API_URL || GAS_API_URL.startsWith("YOUR_GAS")) return;
  
  fetch(GAS_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain"
    },
    body: JSON.stringify({
      action: "deleteStudentRecords",
      class: currentClass,
      name: name
    })
  })
  .then(res => res.json())
  .then(data => {
    if (data && data.success) {
      showToastMsg(`${name} 학생 기록이 스프레드시트에서도 삭제되었습니다.`, '#e74c3c');
      load(); // 최신 상태 재동기화
    } else {
      console.error("서버 학생 기록 삭제 실패:", data ? data.message : "응답 없음");
    }
  })
  .catch(err => {
    console.error("서버 학생 기록 삭제 에러:", err);
  });
}

function resetDashboardData() {
  try {
    if (!confirm("대시보드를 초기화하시겠습니까?\n모든 학생 명단과 감정 기록이 완전히 삭제되며, 이 작업은 되돌릴 수 없습니다.")) {
      return;
    }
    
    // 1. 로컬 데이터 즉시 초기화
    students = [];
    records = [];
    pendingRecords = [];
    selectedDetailStudentName = null;
    saveLocal();
    
    // 화면 갱신
    const studentListArea = document.getElementById('student-list-area');
    if (studentListArea) {
      studentListArea.style.display = 'none';
    }
    renderStudentList();
    
    // 대시보드 내용 갱신
    renderDashboard();
    
    // 개별 기록 선택창도 리셋
    populateDetailButtons();
    renderStudentDetail();
    
    showToastMsg("로컬 데이터가 완전히 초기화되었습니다. 🗑️", "#e74c3c");
    
    // 학생 선택 화면으로 리다이렉트
    showPage('student');
    
    // 2. 서버 연동
    if (!GAS_API_URL || GAS_API_URL.startsWith("YOUR_GAS")) return;
    
    fetch(GAS_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain"
      },
      body: JSON.stringify({
        action: "clearAllData",
        class: currentClass
      })
    })
    .then(res => res.json())
    .then(data => {
      if (data && data.success) {
        showToastMsg("구글 스프레드시트 데이터도 완전히 초기화되었습니다. 🗑️", "#e74c3c");
        load();
      } else {
        console.error("서버 데이터 초기화 실패:", data ? data.message : "응답 없음");
      }
    })
    .catch(err => {
      console.error("서버 데이터 초기화 에러:", err);
    });
  } catch (error) {
    alert("초기화 중 오류 발생: " + error.message + "\n" + error.stack);
  }
}

// ── CRISIS DETECTION LOGIC ──
function detectCrisisStudents() {
  const crisisList = [];
  if (!students || !records) return crisisList;

  students.forEach(s => {
    // 1. 해당 학생의 전체 기록 필터링
    const studentRecords = records.filter(r => r.name === s.name);
    if (studentRecords.length < 3) return; // 최소 3회 등교 기록 필요

    // 2. 날짜별로 그룹화하여 그 날의 마지막 기록(최신 id)을 대표로 선정
    const recordsByDate = {};
    studentRecords.forEach(r => {
      if (!recordsByDate[r.date] || recordsByDate[r.date].id < r.id) {
        recordsByDate[r.date] = r;
      }
    });

    // 3. 날짜 역순(최신순) 정렬
    const sortedDates = Object.keys(recordsByDate).sort((a, b) => b.localeCompare(a));
    if (sortedDates.length < 3) return; // 고유 날짜 3일 이상 필요

    // 4. 최근 3개 등교일의 기록 추출
    const last3Records = [
      recordsByDate[sortedDates[0]],
      recordsByDate[sortedDates[1]],
      recordsByDate[sortedDates[2]]
    ];

    // 5. 3일 연속으로 빨강 또는 파랑(부정 감정)인지 확인
    const isCrisis = last3Records.every(r => r.quadrant === 'red' || r.quadrant === 'blue');
    if (isCrisis) {
      crisisList.push({
        student: s,
        lastRecords: last3Records
      });
    }
  });

  return crisisList;
}

function updateCrisisDashboardPanel() {
  const panel = document.getElementById('crisis-alert-panel');
  const container = document.getElementById('crisis-student-list');
  if (!panel || !container) return;

  const crisisList = detectCrisisStudents();
  if (crisisList.length === 0) {
    panel.style.display = 'none';
    return;
  }

  panel.style.display = 'block';
  container.innerHTML = '';

  crisisList.forEach(c => {
    const span = document.createElement('span');
    span.className = 'badge badge-red';
    span.style.fontSize = '13px';
    span.style.padding = '6px 12px';
    span.style.cursor = 'pointer';
    span.style.display = 'inline-flex';
    span.style.alignItems = 'center';
    span.style.gap = '4px';
    span.style.borderRadius = '16px';
    span.innerHTML = `⚠️ ${c.student.name} (${c.student.num}번)`;
    span.title = '클릭하면 개인 기록 분석 페이지로 이동합니다.';
    span.onclick = () => {
      showPage('student-detail');
      selectDetailStudent(c.student.name);
    };
    container.appendChild(span);
  });
}

// ── REPORT CARD MODAL CONTROLS ──
function openReportModal() {
  const modal = document.getElementById('report-modal');
  if (modal) {
    modal.style.display = 'flex';
    updateReportPreviewRange();
    
    // 기본 코멘트 자동 작성
    const period = document.getElementById('report-period').value;
    const recs = getReportFilteredRecords(period);
    const totalCount = recs.length;
    
    let comment = "";
    if (totalCount === 0) {
      comment = "해당 기간 동안 기록된 학급 감정 데이터가 없습니다.";
    } else {
      const redCnt = recs.filter(r => r.quadrant === 'red').length;
      const yellowCnt = recs.filter(r => r.quadrant === 'yellow').length;
      const blueCnt = recs.filter(r => r.quadrant === 'blue').length;
      const greenCnt = recs.filter(r => r.quadrant === 'green').length;
      const positive = yellowCnt + greenCnt;
      
      const posRatio = Math.round((positive / totalCount) * 100);
      const negRatio = 100 - posRatio;
      
      let dominant = "평온하고 긍정적인";
      if (redCnt > yellowCnt && redCnt > blueCnt && redCnt > greenCnt) dominant = "에너지가 넘치고 다소 긴장된 (스트레스/분노 등)";
      else if (blueCnt > yellowCnt && blueCnt > redCnt && blueCnt > greenCnt) dominant = "에너지가 다소 저하되고 침울한 (우울/피로 등)";
      else if (yellowCnt > redCnt && yellowCnt > blueCnt && yellowCnt > greenCnt) dominant = "활기차고 쾌활하며 에너지가 넘치는";
      
      comment = `이번 기간 동안 우리 반 학생들의 감정을 분석한 결과, 대체로 ${dominant} 흐름을 보였습니다.\n`;
      comment += `학급 전체 긍정 정서(노랑/초록) 비율은 약 ${posRatio}%였으며, 부정 정서(빨강/파랑) 비율은 약 ${negRatio}%였습니다.\n`;
      
      const crisisCount = detectCrisisStudents().length;
      if (crisisCount > 0) {
        comment += `일부 학생들(${crisisCount}명)에게서 연속적인 부정 정서 누적이 감지되어 상담 등 지속적인 관찰을 진행하고 있습니다.`;
      } else {
        comment += "학생들 대다수가 정서적으로 비교적 고르고 편안한 상태를 유지하고 있습니다.";
      }
    }
    document.getElementById('report-comment').value = comment;
  }
}

function closeReportModal() {
  const modal = document.getElementById('report-modal');
  if (modal) modal.style.display = 'none';
}

function getReportFilteredRecords(period) {
  const today = new Date();
  let fromDate = "";
  let toDate = dateStr(today);
  
  if (period === 'today') {
    fromDate = dateStr(today);
  } else if (period === 'week') {
    const d = new Date(today);
    d.setDate(d.getDate() - 6);
    fromDate = dateStr(d);
  } else if (period === 'month') {
    const d = new Date(today);
    d.setDate(d.getDate() - 29); // 30일 간
    fromDate = dateStr(d);
  } else {
    fromDate = ""; // 전체
  }
  
  return records.filter(r => (!fromDate || r.date >= fromDate) && (!toDate || r.date <= toDate));
}

function updateReportPreviewRange() {
  const period = document.getElementById('report-period').value;
  const today = new Date();
  let fromDate = "";
  let toDate = dateStr(today);
  
  if (period === 'today') {
    fromDate = dateStr(today);
  } else if (period === 'week') {
    const d = new Date(today);
    d.setDate(d.getDate() - 6);
    fromDate = dateStr(d);
  } else if (period === 'month') {
    const d = new Date(today);
    d.setDate(d.getDate() - 29);
    fromDate = dateStr(d);
  } else {
    if (records.length > 0) {
      const sorted = [...records].sort((a,b) => a.date.localeCompare(b.date));
      fromDate = sorted[0].date;
      toDate = sorted[sorted.length-1].date;
    } else {
      fromDate = dateStr(today);
    }
  }
  
  document.getElementById('report-range-text').textContent = `${fromDate} ~ ${toDate}`;
}

// Canvas Text wrapping helper
function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split('\n');
  let currentY = y;
  
  for (let i = 0; i < words.length; i++) {
    let line = '';
    let paragraph = words[i];
    
    for (let n = 0; n < paragraph.length; n++) {
      let testLine = line + paragraph[n];
      let metrics = ctx.measureText(testLine);
      let testWidth = metrics.width;
      
      if (testWidth > maxWidth && n > 0) {
        ctx.fillText(line, x, currentY);
        line = paragraph[n];
        currentY += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

function generateAndDownloadReportCard() {
  const period = document.getElementById('report-period').value;
  const commentText = document.getElementById('report-comment').value;
  const rangeText = document.getElementById('report-range-text').textContent;
  
  const recs = getReportFilteredRecords(period);
  const totalCount = recs.length;
  
  if (totalCount === 0) {
    alert("해당 기간 동안 기록된 감정 데이터가 없어 리포트를 생성할 수 없습니다.");
    return;
  }
  
  const scale = 3; // 3배 고화질 (2400x3000)
  const canvas = document.createElement('canvas');
  canvas.width = 800 * scale;
  canvas.height = 1000 * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);
  
  const bgGrad = ctx.createLinearGradient(0, 0, 0, 1000);
  bgGrad.addColorStop(0, '#111827');
  bgGrad.addColorStop(1, '#1f2937');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 800, 1000);
  
  ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 1.5;
  
  function drawRoundRect(x, y, w, h, r, fill = true, stroke = true) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
    if (fill) ctx.fill();
    if (stroke) ctx.stroke();
  }
  
  drawRoundRect(30, 30, 740, 940, 20, true, true);
  
  ctx.fillStyle = '#f1c40f';
  ctx.font = '800 20px "Pretendard", "Nanum Square Round", sans-serif';
  ctx.fillText('나의 감정 온도계 (Mood Meter) 리포트', 60, 85);
  
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 36px "Pretendard", "Nanum Square Round", sans-serif';
  ctx.fillText(`🏫 ${currentClass} 정서 분석 카드`, 60, 135);
  
  ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
  ctx.font = '500 15px "Pretendard", sans-serif';
  ctx.fillText(`📅 기간: ${rangeText}`, 60, 170);
  
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(60, 195);
  ctx.lineTo(740, 195);
  ctx.stroke();
  
  const redCnt = recs.filter(r => r.quadrant === 'red').length;
  const yellowCnt = recs.filter(r => r.quadrant === 'yellow').length;
  const blueCnt = recs.filter(r => r.quadrant === 'blue').length;
  const greenCnt = recs.filter(r => r.quadrant === 'green').length;
  
  const data = [redCnt, yellowCnt, blueCnt, greenCnt];
  const colors = ['#e74c3c', '#f39c12', '#3498db', '#2ecc71'];
  const labels = ['빨강 구역 (스트레스/분노)', '노랑 구역 (에너지/긍정)', '파랑 구역 (우울/피로)', '초록 구역 (안정/평온)'];
  
  const cx = 200;
  const cy = 340;
  const radius = 80;
  const thickness = 24;
  
  let totalData = data.reduce((a,b) => a+b, 0);
  
  if (totalData > 0) {
    let startAngle = -Math.PI / 2;
    for (let i = 0; i < data.length; i++) {
      if (data[i] === 0) continue;
      const angle = (data[i] / totalData) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, startAngle, startAngle + angle);
      ctx.strokeStyle = colors[i];
      ctx.lineWidth = thickness;
      ctx.lineCap = 'round';
      ctx.stroke();
      startAngle += angle;
    }
    
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 24px "Pretendard", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${totalData}건`, cx, cy + 5);
    ctx.font = '500 12px "Pretendard", sans-serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.fillText('총 기록 수', cx, cy + 25);
  } else {
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = '#444';
    ctx.lineWidth = thickness;
    ctx.stroke();
  }
  
  ctx.textAlign = 'left';
  const lx = 370;
  let ly = 275;
  for (let i = 0; i < data.length; i++) {
    const pct = totalData > 0 ? Math.round((data[i] / totalData) * 100) : 0;
    
    ctx.fillStyle = colors[i];
    ctx.beginPath();
    ctx.arc(lx, ly - 5, 8, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 15px "Pretendard", sans-serif';
    ctx.fillText(labels[i].split(' ')[0] + ' ' + labels[i].split(' ')[1], lx + 20, ly);
    
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.font = '500 14px "Pretendard", sans-serif';
    ctx.fillText(`${data[i]}회 (${pct}%)`, lx + 210, ly);
    
    ly += 42;
  }
  
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.beginPath();
  ctx.moveTo(60, 470);
  ctx.lineTo(740, 470);
  ctx.stroke();
  
  const posVal = yellowCnt + greenCnt;
  const posPct = totalData > 0 ? Math.round((posVal / totalData) * 100) : 50;
  const negPct = 100 - posPct;
  
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 16px "Pretendard", sans-serif';
  ctx.fillText('⚖️ 학급 정서 밸런스 지수', 60, 510);
  
  const gx = 60;
  const gy = 530;
  const gw = 680;
  const gh = 24;
  const gr = 12;
  
  ctx.fillStyle = '#4b5563';
  ctx.beginPath();
  drawRoundRect(gx, gy, gw, gh, gr, true, false);
  
  if (totalData > 0) {
    const posWidth = (posPct / 100) * gw;
    
    ctx.fillStyle = '#2ecc71';
    ctx.beginPath();
    if (posPct === 100) {
      drawRoundRect(gx, gy, gw, gh, gr, true, false);
    } else if (posPct > 0) {
      ctx.save();
      ctx.beginPath();
      drawRoundRect(gx, gy, gw, gh, gr, false, false);
      ctx.clip();
      ctx.fillRect(gx, gy, posWidth, gh);
      ctx.restore();
    }
    
    ctx.fillStyle = '#e74c3c';
    if (negPct === 100) {
      drawRoundRect(gx, gy, gw, gh, gr, true, false);
    } else if (negPct > 0) {
      ctx.save();
      ctx.beginPath();
      drawRoundRect(gx, gy, gw, gh, gr, false, false);
      ctx.clip();
      ctx.fillRect(gx + posWidth, gy, gw - posWidth, gh);
      ctx.restore();
    }
  }
  
  ctx.fillStyle = '#2ecc71';
  ctx.font = '700 14px "Pretendard", sans-serif';
  ctx.fillText(`긍정 정서 (노랑/초록) ${posPct}%`, gx, gy + 45);
  
  ctx.fillStyle = '#e74c3c';
  ctx.font = '700 14px "Pretendard", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(`부정 정서 (빨강/파랑) ${negPct}%`, gx + gw, gy + 45);
  
  ctx.textAlign = 'left';
  
  const topCnt = {};
  recs.forEach(r => {
    topCnt[r.kr] = (topCnt[r.kr] || {n:0, q:r.quadrant});
    topCnt[r.kr].n++;
  });
  const topSorted = Object.entries(topCnt).sort((a,b) => b[1].n - a[1].n).slice(0, 3);
  
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 16px "Pretendard", sans-serif';
  ctx.fillText('🏆 학급이 가장 많이 느낀 감정 단어 Top 3', 60, 625);
  
  let tx = 60;
  const tw = 210;
  const th = 60;
  const tr = 8;
  
  for (let i = 0; i < 3; i++) {
    const item = topSorted[i];
    ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    drawRoundRect(tx, 645, tw, th, tr, true, true);
    
    if (item) {
      const moodName = item[0];
      const moodVal = item[1].n;
      const moodQ = item[1].q;
      
      ctx.fillStyle = '#f1c40f';
      ctx.font = '800 13px "Pretendard", sans-serif';
      ctx.fillText(`${i+1}위`, tx + 15, 680);
      
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 15px "Pretendard", sans-serif';
      ctx.fillText(moodName, tx + 50, 675);
      
      ctx.fillStyle = Q_COLORS[moodQ];
      ctx.font = '500 12px "Pretendard", sans-serif';
      ctx.fillText(`${moodVal}회 기록`, tx + 50, 693);
    } else {
      ctx.fillStyle = 'rgba(255,255,255,0.2)';
      ctx.font = '500 13px "Pretendard", sans-serif';
      ctx.fillText('-', tx + tw/2 - 5, 680);
    }
    tx += tw + 25;
  }
  
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.beginPath();
  ctx.moveTo(60, 730);
  ctx.lineTo(740, 730);
  ctx.stroke();
  
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 16px "Pretendard", sans-serif';
  ctx.fillText('💡 교사의 정서 조언 & 피드백 코멘트', 60, 765);
  
  ctx.fillStyle = 'rgba(241, 196, 15, 0.04)';
  ctx.strokeStyle = 'rgba(241, 196, 15, 0.15)';
  ctx.beginPath();
  drawRoundRect(60, 785, 680, 120, 10, true, true);
  
  ctx.fillStyle = '#ffffff';
  ctx.font = '500 14px "Pretendard", sans-serif';
  wrapText(ctx, commentText, 80, 815, 640, 22);
  
  ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
  ctx.font = '700 12px "Pretendard", sans-serif';
  ctx.fillText('Z-Vibe Mood Meter © 2026', 60, 945);
  
  ctx.textAlign = 'right';
  ctx.fillText('스프레드시트 연동 정서 리포트 카드', 740, 945);
  
  try {
    const link = document.createElement('a');
    link.download = `학급감정리포트_${currentClass}_${dateStr(new Date())}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToastMsg("리포트 카드가 PNG 이미지 파일로 저장되었습니다! 💾", "#2ecc71");
    closeReportModal();
  } catch (err) {
    console.error("Canvas toDataURL / 다운로드 에러:", err);
    alert("이미지 파일 생성 중 보안 오류 또는 기술 오류가 발생했습니다. 브라우저 설정을 확인해 주세요.");
  }
}

// ── ADD CLASS MODAL CONTROLS ──
function openClassModal() {
  const modal = document.getElementById('class-modal');
  if (modal) {
    document.getElementById('class-modal-grade').value = '';
    document.getElementById('class-modal-num').value = '';
    modal.style.display = 'flex';
    document.getElementById('class-modal-grade').focus();
  }
}

function closeClassModal() {
  const modal = document.getElementById('class-modal');
  if (modal) modal.style.display = 'none';
}

function submitAddClass() {
  const gradeVal = document.getElementById('class-modal-grade').value.trim();
  const numVal = document.getElementById('class-modal-num').value.trim();
  
  if (!gradeVal || !numVal) {
    alert("학년과 반을 모두 입력해 주세요.");
    return;
  }
  
  const className = `${gradeVal}학년 ${numVal}반`;
  const trimmed = className.trim();
  
  if (classes.includes(trimmed)) {
    alert("이미 존재하는 학급 이름입니다: " + trimmed);
    return;
  }
  
  closeClassModal();
  
  if (!GAS_API_URL || GAS_API_URL.startsWith("YOUR_GAS")) {
    classes.push(trimmed);
    classes.sort();
    changeClass(trimmed);
    updateClassDropdown();
    return;
  }
  
  // 비동기로 구글에 신규 학급 생성 요청 전송
  fetch(GAS_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain"
    },
    body: JSON.stringify({
      action: "addClass",
      class: trimmed
    })
  })
  .then(res => res.json())
  .then(data => {
    if (data && data.success) {
      showToastMsg("학급 '" + trimmed + "'이(가) 클라우드에 생성되었습니다. 🏫", "#2ecc71");
      loadClassList().then(() => {
        changeClass(trimmed);
      });
    } else {
      alert("학급 생성 실패: " + (data ? data.message : "응답 없음"));
    }
  })
  .catch(err => {
    console.error("학급 추가 API 에러:", err);
    alert("학급 추가 과정에서 네트워크 오류가 발생했습니다.");
  });
}

// ── CUMULATIVE DATA SAVE / LOAD ──
function exportAccumulatedData() {
  if (!currentClass) {
    alert("학급이 선택되지 않았습니다.");
    return;
  }
  
  if (records.length === 0) {
    alert("저장할 누적 정서 데이터가 없습니다.");
    return;
  }
  
  const rows = [['ID', '날짜', '시간', '학번/번호', '이름', '성별', '구역', '감정(한국어)', '감정(영어)']];
  const sortedRecords = [...records].sort((a,b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
  
  sortedRecords.forEach(r => {
    rows.push([
      r.id,
      r.date,
      r.time,
      r.studentNum,
      r.name,
      r.gender,
      Q_LABELS[r.quadrant] || r.quadrant,
      r.kr,
      r.en
    ]);
  });
  
  const ws = XLSX.utils.aoa_to_sheet(rows);
  
  ws['!cols'] = [
    {wch: 18}, // ID
    {wch: 15}, // 날짜
    {wch: 12}, // 시간
    {wch: 12}, // 번호
    {wch: 12}, // 이름
    {wch: 10}, // 성별
    {wch: 12}, // 구역
    {wch: 22}, // 감정(한국어)
    {wch: 22}  // 감정(영어)
  ];
  
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, currentClass + '_누적데이터');
  
  const fileName = `나의감정온도계_누적데이터_${currentClass}_${dateStr(new Date())}.xlsx`;
  XLSX.writeFile(wb, fileName);
  showToastMsg("전체 학생의 누적 데이터가 엑셀로 저장되었습니다! 💾", "#2ecc71");
}

function importAccumulatedExcel(input) {
  if (!currentClass) {
    alert("학급이 선택되지 않았습니다.");
    input.value = "";
    return;
  }
  
  const file = input.files[0]; if(!file) return;
  const reader = new FileReader();
  
  reader.onload = e => {
    try {
      const wb = XLSX.read(e.target.result, {type:'array'});
      const ws = wb.Sheets[wb.SheetNames[0]];
      const data = XLSX.utils.sheet_to_json(ws);
      
      if (data.length === 0) {
        alert("엑셀 파일에 데이터가 존재하지 않습니다.");
        return;
      }
      
      const importedRecords = data.map((row, index) => {
        const getVal = (possibleKeys) => {
          for (let key of possibleKeys) {
            if (row[key] !== undefined) return String(row[key]).trim();
          }
          return "";
        };
        
        const idVal = getVal(['ID', 'id', 'Id']);
        const dateVal = getVal(['날짜', 'date', 'Date']);
        const timeVal = getVal(['시간', 'time', 'Time']);
        const numVal = getVal(['번호', '학번/번호', '학번', 'studentNum', 'Number']);
        const nameVal = getVal(['이름', 'name', 'Name']);
        const genderVal = getVal(['성별', 'gender', 'Gender']);
        const quadValRaw = getVal(['구역', 'quadrant', 'Quadrant']);
        const krVal = getVal(['감정(한국어)', '감정', 'kr', 'Korean']);
        const enVal = getVal(['감정(영어)', 'en', 'English']);
        
        let quadrant = 'green';
        const qLower = quadValRaw.toLowerCase();
        if (qLower.includes('red') || qLower.includes('빨강')) quadrant = 'red';
        else if (qLower.includes('yellow') || qLower.includes('노랑')) quadrant = 'yellow';
        else if (qLower.includes('blue') || qLower.includes('파랑')) quadrant = 'blue';
        else if (qLower.includes('green') || qLower.includes('초록')) quadrant = 'green';
        
        return {
          id: idVal ? Number(idVal) : Date.now() + index,
          date: normalizeDateStr(dateVal),
          time: normalizeTimeStr(timeVal),
          studentNum: numVal,
          name: nameVal,
          gender: genderVal,
          quadrant: quadrant,
          kr: krVal,
          en: enVal
        };
      }).filter(r => r.name);
      
      if (importedRecords.length === 0) {
        alert("가져올 수 있는 정서 레코드 데이터가 존재하지 않습니다. 헤더명을 확인해 주세요.");
        return;
      }
      
      if (confirm(`불러온 ${importedRecords.length}개의 기록을 현재 학급(${currentClass}) 데이터로 적용할까요?\n(중복되지 않는 새 레코드만 병합 및 서버 연동이 진행됩니다.)`)) {
        const existingIds = new Set(records.map(r => Number(r.id)));
        const newRecords = importedRecords.filter(r => !existingIds.has(Number(r.id)));
        
        if (newRecords.length === 0) {
          showToastMsg("새롭게 추가할 누적 기록이 없습니다. (모든 데이터 중복)", "#e67e22");
          return;
        }
        
        records = [...records, ...newRecords];
        pendingRecords = [...pendingRecords, ...newRecords];
        
        saveLocal();
        showToastMsg(`${newRecords.length}개의 새로운 기록이 누적 데이터에 성공적으로 병합되었습니다!`, "#2ecc71");
        
        if (document.getElementById('page-dashboard').classList.contains('active')) {
          renderDashboard();
        }
        if (document.getElementById('page-student-detail').classList.contains('active')) {
          renderStudentDetail();
        }
        
        retryPendingRecords();
      }
    } catch (err) {
      alert("엑셀 불러오기 파싱 중 오류가 발생했습니다: " + err.message);
    }
  };
  
  reader.readAsArrayBuffer(file);
  input.value = "";
}