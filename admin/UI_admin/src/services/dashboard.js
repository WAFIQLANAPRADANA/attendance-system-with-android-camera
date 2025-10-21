import api from '../lib/api';
import { csvAttendanceMonthly, csvAttendanceToday, csvDashboardTop } from '../mock/utils';
const isMock = import.meta.env.VITE_USE_MOCK === 'true';

export const getSummary = (params)=> api.get('/dashboard/summary',{ params }).then(r=>r.data);
export const getPie     = (params)=> api.get('/dashboard/pie',{ params }).then(r=>r.data);
export const getMonthly = (params)=> api.get('/dashboard/monthly',{ params }).then(r=>r.data);

export const exportTopDashboard = async()=> { if(isMock) return csvDashboardTop(); };
export const exportTodayTable   = async()=> { if(isMock) return csvAttendanceToday(); };
export const exportMonthlyReport= async(m)=> { if(isMock) return csvAttendanceMonthly(m); };

export const syncDevices = ()=> api.post('/devices/sync').then(r=>r.data);
