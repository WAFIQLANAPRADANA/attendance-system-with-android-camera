import { loadDB } from './db';

export const todayStr = () => new Date().toISOString().slice(0,10);

export function paginate(items, page=1, perPage=10){
  const total = items.length, start = (page-1)*perPage;
  return { data: items.slice(start, start+perPage), total, per_page:perPage, current_page:page, last_page: Math.max(1, Math.ceil(total/perPage)) };
}

export function downloadCSV(filename, rows){
  const csv = rows.map(r => r.map(x => {
    if (x == null) return '';
    const s = String(x);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g,'""')}"` : s;
  }).join(',')).join('\n');
  const blob = new Blob([csv], { type:'text/csv;charset=utf-8' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename; a.click(); URL.revokeObjectURL(a.href);
}

/* CSV helpers */
export function csvEmployees(){
  const db = loadDB();
  const rows = [['ID','PIN','Kode','Nama','Panggilan','Unit','Jabatan','Gender','Lokasi','FaceReg','Hak Akses','Status','Status Kerja','Mulai','Selesai']];
  db.employees.forEach(e => rows.push([e.id,e.pin,e.code,e.name,e.nickname,e.unit,e.position,e.gender,e.location,e.face_registered?'yes':'no',e.access_level,e.status,e.work_status,e.start_date||'',e.end_date||'']));
  downloadCSV(`employees_${Date.now()}.csv`, rows);
}
export function csvAttendanceToday(){
  const db = loadDB(); const d=todayStr();
  const rows = [['ID','Nama','Unit','Status','Masuk','Keluar']];
  db.employees.filter(e=>e.status==='active').forEach(e=>{
    const rec = db.attendance.find(a=>a.employee_id===e.id && a.date===d);
    rows.push([e.id,e.name,e.unit||'',rec?.status||'absent',rec?.check_in||'',rec?.check_out||'']);
  });
  downloadCSV(`attendance_today_${d}.csv`, rows);
}
export function csvDashboardTop(){
  const db = loadDB(); const d = todayStr();
  const total = db.employees.filter(e=>e.status==='active').length;
  const present = db.attendance.filter(a=>a.date===d && a.status==='present').length;
  const late = db.attendance.filter(a=>a.date===d && a.status==='late').length;
  const absent = Math.max(0, total - (present+late));
  const rows = [['SUMMARY'],['Tanggal',d],['Total Karyawan',total],['Hadir',present],['Terlambat',late],['Tidak Hadir',absent],[],['ID','Nama','Unit','Status','Masuk','Keluar']];
  db.employees.filter(e=>e.status==='active').forEach(e=>{
    const rec = db.attendance.find(a=>a.employee_id===e.id && a.date===d);
    rows.push([e.id,e.name,e.unit||'',rec?.status||'absent',rec?.check_in||'',rec?.check_out||'']);
  });
  downloadCSV(`dashboard_${d}.csv`, rows);
}
export function csvAttendanceMonthly(month){
  const db = loadDB(); const m = month || new Date().toISOString().slice(0,7);
  const rows = [['Tanggal','Employee ID','Nama','Status','Masuk','Keluar']];
  db.attendance.filter(a=>a.date.startsWith(m)).sort((a,b)=>a.date.localeCompare(b.date)).forEach(a=>{
    const e = db.employees.find(x=>x.id===a.employee_id);
    rows.push([a.date,a.employee_id,e?.name||'',a.status,a.check_in||'',a.check_out||'']);
  });
  downloadCSV(`attendance_monthly_${m}.csv`, rows);
}
export function csvSchedules(){
  const db = loadDB();
  const rows = [['ID','Nama','Aktif','Start','End','StartTime','EndTime','Notes']];
  db.schedules.forEach(s=>rows.push([s.id,s.name,s.active?'yes':'no',s.start_date||'',s.end_date||'',s.start_time||'',s.end_time||'',s.notes||'']));
  downloadCSV(`schedules_${Date.now()}.csv`, rows);
}
