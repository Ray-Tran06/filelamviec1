/* Quản lý booking + UI */
const STORAGE_KEY = "totti_booking_app_v1";

// dữ liệu model
let state = {
  history: [],      // mảng booking {id,name,date,time,created, canceled}
  cancelCount: 0
};

// tải từ localStorage
function loadState(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if(raw) state = JSON.parse(raw);
  }catch(e){
    console.warn("Không load được state", e);
  }
}
function saveState(){
  try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }catch(e){}
}

/* mở/đóng service panel:
   id: 'booking' | 'tao-giai' | 'ghep-doi' | 'hai-lai'
*/
function openService(id){
  // đóng tất cả trước
  document.querySelectorAll('.panel').forEach(el=>{
    el.classList.remove('open');
  });
  // mở panel mục đích
  const panel = document.getElementById(id);
  if(!panel) return;
  panel.classList.add('open');

  // scroll mượt tới panel (center)
  setTimeout(()=> {
    panel.scrollIntoView({behavior:'smooth', block: 'center'});
  }, 80);
}

function closeService(id){
  const panel = document.getElementById(id);
  if(panel) panel.classList.remove('open');
}

/* Đặt sân */
function submitBooking(){
  const name = document.getElementById('inputName').value.trim();
  const date = document.getElementById('inputDate').value;
  const time = document.getElementById('inputTime').value;
  const msgEl = document.getElementById('bookingMessage');

  if(!name || !date || !time){
    msgEl.textContent = "⚠ Vui lòng nhập đầy đủ: tên, ngày và giờ.";
    msgEl.style.color = "#ffd1d1";
    return;
  }

  const rec = {
    id: Date.now(),
    name, date, time,
    created: new Date().toISOString(),
    canceled: false
  };
  state.history.unshift(rec);
  saveState();
  renderHistory();

  msgEl.style.color = "#d4ffd4";
  msgEl.textContent = `✅ Đặt sân thành công: ${name} — ${date} ${time}`;
  // tùy chọn: tự đóng sau 1s
  setTimeout(()=> closeService('booking'), 900);
  // clear form
  document.getElementById('inputName').value = '';
  document.getElementById('inputDate').value = '';
  document.getElementById('inputTime').value = '';
}

/* render lịch sử */
function renderHistory(){
  const ul = document.getElementById('historyList');
  ul.innerHTML = '';
  if(state.history.length === 0){
    ul.innerHTML = '<li style="opacity:.6">Chưa có lịch sử đặt sân</li>';
  } else {
    state.history.forEach(item=>{
      const li = document.createElement('li');
      li.innerHTML = `
        <div>
          <strong>${escapeHtml(item.name)}</strong>
          <div style="font-size:13px; opacity:.9">${item.date} ${item.time}</div>
          ${item.canceled ? '<div style="color:#ffb3b3;font-size:13px">Đã huỷ</div>' : ''}
        </div>
        <div>
          ${item.canceled ? '' : `<button onclick="cancelBooking(${item.id})" style="padding:6px 10px;border-radius:6px;border:none;background:#ff7a7a;cursor:pointer">Huỷ</button>`}
        </div>
      `;
      ul.appendChild(li);
    });
  }
  updateUyTin();
}

/* huỷ booking */
function cancelBooking(id){
  const idx = state.history.findIndex(h=>h.id===id);
  if(idx === -1) return;
  state.history[idx].canceled = true;
  state.cancelCount = (state.cancelCount || 0) + 1;
  saveState();
  renderHistory();
}

/* update uy tín theo công thức: 100 - N*8 (N = cancelCount), clamp 0..100 */
function updateUyTin(){
  const N = state.cancelCount || 0;
  let uy = 100 - (N * 8);
  if(uy < 0) uy = 0;
  document.getElementById('uyTin').textContent = uy + "%";
}

/* Tạo giải (nhỏ) */
function createCup(){
  const name = document.getElementById('cupName').value.trim();
  const n = parseInt(document.getElementById('cupTeams').value);
  const el = document.getElementById('cupMsg');
  if(!name || !n || n < 2){
    el.style.color = '#ffd1d1';
    el.textContent = '⚠ Vui lòng nhập tên giải và số đội (>=2)';
    return;
  }
  el.style.color = '#d4ffd4';
  el.textContent = `🏆 Đã tạo giải "${name}" với ${n} đội.`;
  setTimeout(()=> closeService('tao-giai'), 1000);
  document.getElementById('cupName').value='';
  document.getElementById('cupTeams').value='';
}

/* Ghép đội */
function pairTeams(){
  const raw = document.getElementById('teamsList').value.trim();
  const out = document.getElementById('pairResult');
  if(!raw){
    out.style.color='#ffd1d1';
    out.textContent = '⚠ Hãy nhập ít nhất 2 đội (mỗi dòng 1 đội).';
    return;
  }
  const arr = raw.split('\n').map(s=>s.trim()).filter(Boolean);
  if(arr.length < 2){
    out.style.color='#ffd1d1';
    out.textContent = '⚠ Cần ít nhất 2 đội để ghép.';
    return;
  }
  // shuffle
  for(let i = arr.length -1; i>0; i--){
    const j = Math.floor(Math.random()*(i+1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  let lines = [];
  for(let i=0;i<arr.length;i+=2){
    const a = arr[i];
    const b = arr[i+1] || '(chờ)';
    lines.push(`${a}  vs  ${b}`);
  }
  out.style.color = '#d4ffd4';
  out.textContent = lines.join('\n');
}

/* Hai lai */
function doHaiLai(){
  const choices = ['Messi','Ronaldo','Neymar','Mbappé','Haaland','Lewandowski'];
  const a = choices[Math.floor(Math.random()*choices.length)];
  const b = choices[Math.floor(Math.random()*choices.length)];
  document.getElementById('haiResult').textContent = `${a} + ${b}`;
}

/* Xóa lịch sử */
function clearHistory(){
  if(!confirm('Xóa toàn bộ lịch sử?')) return;
  state.history = [];
  state.cancelCount = 0;
  saveState();
  renderHistory();
}

/* helper escape html */
function escapeHtml(s){
  return (s+'').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

/* Khi load => load state, render history, init uy tín */
window.addEventListener('load', ()=>{
  loadState();
  renderHistory();
  updateUyTin();

  // đóng panel nếu click ngoài (nếu muốn)
  document.addEventListener('click', (e) => {
    // nếu click ngoài panel-inner khi panel mở => đóng
    document.querySelectorAll('.panel.open').forEach(panel=>{
      const inner = panel.querySelector('.panel-inner');
      if(inner && !inner.contains(e.target) && !e.target.classList.contains('svc-btn')){
        // close
        panel.classList.remove('open');
      }
    });
  });
});
