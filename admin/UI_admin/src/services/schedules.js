import api from '../lib/api';
import { csvSchedules } from '../mock/utils';
const isMock = import.meta.env.VITE_USE_MOCK === 'true';

export const fetchSchedules=(params)=>api.get('/schedules',{params}).then(r=>r.data);
export const createSchedule=(payload)=>api.post('/schedules',payload).then(r=>r.data);
export const updateSchedule=(id,payload)=>api.put(`/schedules/${id}`,payload).then(r=>r.data);
export const deleteSchedule=(id)=>api.delete(`/schedules/${id}`).then(r=>r.data);

export const bulkSchedules=(ids,action)=>api.post('/schedules/bulk',{ids,action}).then(r=>r.data);
export const assignEmployees=(scheduleId,employeeIds)=>api.post(`/schedules/${scheduleId}/assign`,{employee_ids:employeeIds}).then(r=>r.data);
export const unassignEmployee=(scheduleId,employeeId)=>api.post(`/schedules/${scheduleId}/unassign`,{employee_id:employeeId}).then(r=>r.data);

export const exportSchedules=async()=>{ if(isMock) return csvSchedules(); };
