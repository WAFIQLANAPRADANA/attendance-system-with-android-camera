import MockAdapter from 'axios-mock-adapter';
import { loadDB, saveDB } from './db';
import { paginate, todayStr } from './utils';

export function initMockServer(api){
  const mock = new MockAdapter(api, { delayResponse: 250 });
  const ok = d => [200,d], bad = (m='Bad Request') => [400,{message:m}], nf = (m='Not Found') => [404,{message:m}];

  /* AUTH */
  mock.onPost(/\/auth\/login$/).reply(cfg=>{
    const b = JSON.parse(cfg.data||'{}'); const db = loadDB();
    const u = db.users.find(x => x.email===b.email && x.password===b.password);
    return u ? ok({ token:'mock-token', user:{ id:u.id,name:u.name,email:u.email,role:u.role } }) : [401,{message:'Invalid credentials'}];
  });
  mock.onGet(/\/auth\/me$/).reply(()=>{ const u=loadDB().users[0]; return ok({ id:u.id,name:u.name,email:u.email,role:u.role }); });
  mock.onPost(/\/auth\/logout$/).reply(()=>ok({message:'ok'}));

  /* DASHBOARD */
  mock.onGet(/\/dashboard\/summary$/).reply(cfg=>{
    const db=loadDB(); const d=new URLSearchParams(cfg.params).get('date')||todayStr();
    const active=db.employees.filter(e=>e.status==='active').length;
    const present=db.attendance.filter(a=>a.date===d && a.status==='present').length;
    const late=db.attendance.filter(a=>a.date===d && a.status==='late').length;
    const absent=Math.max(0, active-(present+late));
    return ok({ date:d,total_employees:active,present_today:present,late_today:late,absent_today:absent });
  });
  mock.onGet(/\/dashboard\/pie$/).reply(()=>{
    const db=loadDB(); const d=todayStr();
    const active=db.employees.filter(e=>e.status==='active').length;
    const present=db.attendance.filter(a=>a.date===d && a.status==='present').length;
    const late=db.attendance.filter(a=>a.date===d && a.status==='late').length;
    const absent=Math.max(0, active-(present+late));
    return ok([{label:'hadir',value:present},{label:'terlambat',value:late},{label:'tidak hadir',value:absent}]);
  });
  mock.onGet(/\/dashboard\/monthly$/).reply(cfg=>{
    const db=loadDB(); const month=new URLSearchParams(cfg.params).get('month')||new Date().toISOString().slice(0,7);
    const active=db.employees.filter(e=>e.status==='active').length;
    const [y,m]=month.split('-').map(Number); const last=new Date(y,m,0).getDate(); const map=new Map();
    db.attendance.filter(a=>a.date.startsWith(month)).forEach(a=>{
      const v=map.get(a.date)||{present:0,late:0}; if(a.status==='present') v.present++; if(a.status==='late') v.late++; map.set(a.date,v);
    });
    const out=[]; for(let d=1; d<=last; d++){ const ds=`${month}-${String(d).padStart(2,'0')}`;
      const v=map.get(ds)||{present:0,late:0}; out.push({date:ds,present:v.present,late:v.late,absent:Math.max(0,active-(v.present+v.late))});
    }
    return ok(out);
  });
  mock.onPost(/\/devices\/sync$/).reply(()=>ok({status:'ok',message:'Sync started (mock)'}));

  /* EMPLOYEES */
  mock.onGet(/\/employees$/).reply(cfg=>{
    const db=loadDB(); const p=new URLSearchParams(cfg.params); let rows=[...db.employees];
    const s=p.get('search'); if(s){ const q=s.toLowerCase(); rows=rows.filter(e=>[e.name,e.nickname,e.code,e.pin,e.email].some(v=>(v||'').toLowerCase().includes(q))); }
    for(const f of ['unit','position','gender','access_level','status','work_status']){ const v=p.get(f); if(v) rows=rows.filter(e=>(e[f]||'')===v); }
    const page=Number(p.get('page')||1), per=Number(p.get('per_page')||10);
    return ok(paginate(rows,page,per));
  });
  mock.onPost(/\/employees\/bulk-status$/).reply(cfg=>{
    const db=loadDB(); const { ids,status } = JSON.parse(cfg.data||'{}');
    if(!Array.isArray(ids)||!status) return bad('ids/status required');
    db.employees=db.employees.map(e=>ids.includes(e.id)?{...e,status,updated_at:Date.now()}:e); saveDB(db); return ok({updated:ids.length});
  });
  mock.onPost(/\/employees$/).reply(cfg=>{
    const db=loadDB(); const b=JSON.parse(cfg.data||'{}'); if(!b.pin||!b.code||!b.name) return bad('pin, code, name required');
    const id=db.seq.emp++; const now=Date.now();
    const row={ id,nickname:null,email:null,phone:null,unit:null,position:null,gender:null,photo_url:'',location:'',face_registered:false,access_level:'employee',status:'active',work_status:'permanent',start_date:null,end_date:null,created_at:now,updated_at:now,...b };
    db.employees.push(row); saveDB(db); return ok(row);
  });
  mock.onGet(/\/employees\/\d+$/).reply(cfg=>{
    const id=Number(cfg.url.split('/').pop()); const db=loadDB(); const row=db.employees.find(e=>e.id===id);
    return row?ok(row):nf();
  });
  mock.onPut(/\/employees\/\d+$/).reply(cfg=>{
    const id=Number(cfg.url.split('/').pop()); const db=loadDB(); const upd=JSON.parse(cfg.data||'{}');
    const i=db.employees.findIndex(e=>e.id===id); if(i<0) return nf(); db.employees[i]={...db.employees[i],...upd,updated_at:Date.now()}; saveDB(db); return ok(db.employees[i]);
  });
  mock.onDelete(/\/employees\/\d+$/).reply(cfg=>{
    const id=Number(cfg.url.split('/').pop()); const db=loadDB();
    db.employees=db.employees.filter(e=>e.id!==id); db.attendance=db.attendance.filter(a=>a.employee_id!==id); saveDB(db); return ok({message:'Deleted'});
  });

  /* ATTENDANCE */
  mock.onGet(/\/attendance$/).reply(cfg=>{
    const db=loadDB(); const p=new URLSearchParams(cfg.params);
    let rows = db.attendance.map(a=>({...a, employee: db.employees.find(e=>e.id===a.employee_id)||null}));
    const f=(k,fn)=>{ const v=p.get(k); if(v) rows=rows.filter(fn(v)); };
    f('employee_id',v=>x=>x.employee_id===Number(v)); f('date',v=>x=>x.date===v); f('from',v=>x=>x.date>=v); f('to',v=>x=>x.date<=v); f('status',v=>x=>x.status===v);
    rows.sort((a,b)=>b.date.localeCompare(a.date));
    const page=Number(p.get('page')||1), per=Number(p.get('per_page')||20); return ok(paginate(rows,page,per));
  });
  mock.onPost(/\/attendance$/).reply(cfg=>{
    const db=loadDB(); const b=JSON.parse(cfg.data||'{}'); if(!b.employee_id||!b.date) return bad('employee_id & date required');
    const i=db.attendance.findIndex(a=>a.employee_id===b.employee_id && a.date===b.date); const now=Date.now();
    if(i>=0){ db.attendance[i]={...db.attendance[i],status:b.status||db.attendance[i].status,notes:b.notes??db.attendance[i].notes,source:'manual',updated_at:now}; }
    else { db.attendance.push({id:db.seq.att++,employee_id:b.employee_id,date:b.date,check_in:null,check_out:null,status:b.status||'present',source:'manual',notes:b.notes||null,created_at:now,updated_at:now}); }
    saveDB(db); return ok(i>=0?db.attendance[i]:db.attendance.at(-1));
  });

  /* SCHEDULES */
  mock.onGet(/\/schedules$/).reply(cfg=>{
    const db=loadDB(); const p=new URLSearchParams(cfg.params); let rows=[...db.schedules];
    if(p.get('active')!==null){ const act=['true','1','yes'].includes((p.get('active')||'').toLowerCase()); rows=rows.filter(s=>!!s.active===act); }
    const s=p.get('search'); if(s) rows=rows.filter(x=>x.name.toLowerCase().includes(s.toLowerCase()));
    const page=Number(p.get('page')||1), per=Number(p.get('per_page')||10); return ok(paginate(rows,page,per));
  });
  mock.onPost(/\/schedules$/).reply(cfg=>{
    const db=loadDB(); const b=JSON.parse(cfg.data||'{}'); const id=db.seq.sch++; const now=Date.now();
    const row={id,name:b.name||`Schedule ${id}`,active:!!b.active,start_date:b.start_date||null,end_date:b.end_date||null,start_time:b.start_time||null,end_time:b.end_time||null,notes:b.notes||'',employees:[],created_at:now,updated_at:now};
    db.schedules.push(row); saveDB(db); return ok(row);
  });
  mock.onGet(/\/schedules\/\d+$/).reply(cfg=>{
    const id=Number(cfg.url.split('/').pop()); const db=loadDB(); const s=db.schedules.find(x=>x.id===id);
    if(!s) return nf(); const employees=(s.employees||[]).map(eid=>db.employees.find(e=>e.id===eid)).filter(Boolean); return ok({...s,employees});
  });
  mock.onPut(/\/schedules\/\d+$/).reply(cfg=>{
    const id=Number(cfg.url.split('/').pop()); const db=loadDB(); const b=JSON.parse(cfg.data||'{}'); const i=db.schedules.findIndex(x=>x.id===id);
    if(i<0) return nf(); db.schedules[i]={...db.schedules[i],...b,updated_at:Date.now()}; saveDB(db); return ok(db.schedules[i]);
  });
  mock.onDelete(/\/schedules\/\d+$/).reply(cfg=>{
    const id=Number(cfg.url.split('/').pop()); const db=loadDB(); db.schedules=db.schedules.filter(x=>x.id!==id); saveDB(db); return ok({message:'Deleted'});
  });
  mock.onPost(/\/schedules\/bulk$/).reply(cfg=>{
    const db=loadDB(); const { ids,action } = JSON.parse(cfg.data||'{}'); if(!Array.isArray(ids)||!action) return bad('ids/action required');
    if(action==='delete') db.schedules=db.schedules.filter(s=>!ids.includes(s.id));
    else if(action==='activate') db.schedules=db.schedules.map(s=>ids.includes(s.id)?{...s,active:true}:s);
    else if(action==='deactivate') db.schedules=db.schedules.map(s=>ids.includes(s.id)?{...s,active:false}:s);
    saveDB(db); return ok({done:ids.length});
  });
  mock.onPost(/\/schedules\/\d+\/assign$/).reply(cfg=>{
    const id=Number(cfg.url.split('/')[2]); const db=loadDB(); const { employee_ids } = JSON.parse(cfg.data||'{}');
    const s=db.schedules.find(x=>x.id===id); if(!s) return nf(); s.employees=Array.from(new Set([...(s.employees||[]), ...employee_ids])); saveDB(db); return ok(s);
  });
  mock.onPost(/\/schedules\/\d+\/unassign$/).reply(cfg=>{
    const id=Number(cfg.url.split('/')[2]); const db=loadDB(); const { employee_id } = JSON.parse(cfg.data||'{}');
    const s=db.schedules.find(x=>x.id===id); if(!s) return nf(); s.employees=(s.employees||[]).filter(eid=>eid!==employee_id); saveDB(db); return ok(s);
  });
}
