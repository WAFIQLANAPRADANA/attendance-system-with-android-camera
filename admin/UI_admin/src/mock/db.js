const KEY = 'mock_db_v1';
const today = () => new Date().toISOString().slice(0,10);

export function loadDB(){ const raw = localStorage.getItem(KEY); return raw ? JSON.parse(raw) : seed(); }
export function saveDB(db){ localStorage.setItem(KEY, JSON.stringify(db)); return db; }
export function resetDB(){ localStorage.removeItem(KEY); return seed(); }

function seed(){
  const employees = [
    { id:1,pin:'0001',code:'EMP-001',name:'Budi Santoso',nickname:'Budi',email:'budi@example.com',phone:'0812',unit:'Akademik',position:'Guru',gender:'male',photo_url:'',location:'Kampus A',face_registered:true,access_level:'employee',status:'active',work_status:'permanent',start_date:'2024-07-01',end_date:null,created_at:Date.now(),updated_at:Date.now() },
    { id:2,pin:'0002',code:'EMP-002',name:'Siti Aminah',nickname:'Siti',email:'siti@example.com',phone:'0813',unit:'Tata Usaha',position:'Staf',gender:'female',photo_url:'',location:'Kampus A',face_registered:false,access_level:'employee',status:'active',work_status:'permanent',start_date:'2024-03-10',end_date:null,created_at:Date.now(),updated_at:Date.now() },
    { id:3,pin:'0003',code:'EMP-003',name:'Agus Salim',nickname:'Agus',email:'agus@example.com',phone:'0814',unit:'Akademik',position:'Guru',gender:'male',photo_url:'',location:'Kampus B',face_registered:true,access_level:'employee',status:'inactive',work_status:'contract',start_date:'2023-01-01',end_date:'2025-12-31',created_at:Date.now(),updated_at:Date.now() },
  ];
  const attendance = [
    { id:1,employee_id:1,date:today(),check_in:new Date().toISOString(),check_out:null,status:'present',source:'manual',notes:null,created_at:Date.now(),updated_at:Date.now() },
    { id:2,employee_id:2,date:today(),check_in:new Date().toISOString(),check_out:null,status:'late',source:'manual',notes:'Macet',created_at:Date.now(),updated_at:Date.now() },
  ];
  const schedules = [
    { id:1,name:'Shift Pagi',active:true,start_date:today(),end_date:null,start_time:'07:00',end_time:'15:00',notes:'Senin-Jumat',employees:[1,2],created_at:Date.now(),updated_at:Date.now() },
    { id:2,name:'Shift Siang',active:false,start_date:today(),end_date:null,start_time:'13:00',end_time:'21:00',notes:'',employees:[],created_at:Date.now(),updated_at:Date.now() },
  ];
  const users = [{ id:1,email:'admin@school.test',password:'password123',name:'Administrator',role:'admin' }];
  return saveDB({ users, employees, attendance, schedules, seq:{ emp:4, att:3, sch:3 } });
}
