import api from '../lib/api';
import { csvEmployees } from '../mock/utils';
const isMock = import.meta.env.VITE_USE_MOCK === 'true';

export const fetchEmployees=(params)=>api.get('/employees',{params}).then(r=>r.data);
export const createEmployee=(payload)=>api.post('/employees',payload).then(r=>r.data);
export const updateEmployee=(id,payload)=>api.put(`/employees/${id}`,payload).then(r=>r.data);
export const deleteEmployee=(id)=>api.delete(`/employees/${id}`).then(r=>r.data);
export const bulkStatus=(ids,status)=>api.post('/employees/bulk-status',{ids,status}).then(r=>r.data);

export const exportEmployees=async()=>{ if(isMock) return csvEmployees(); };
