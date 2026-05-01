const API='http://localhost:4321/api';
export const getDashboard=()=>fetch(`${API}/dashboard`).then(r=>r.json());
export const getFronts=()=>fetch(`${API}/fronts`).then(r=>r.json());
export const createFront=(payload:unknown)=>fetch(`${API}/fronts`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)}).then(r=>r.json());
export const getMemory=()=>fetch(`${API}/memory`).then(r=>r.json());
export const saveMemory=(payload:unknown)=>fetch(`${API}/memory`,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)}).then(r=>r.json());
export const getFractal=()=>fetch(`${API}/fractal`).then(r=>r.json());
export const getLLM=()=>fetch(`${API}/settings/llm`).then(r=>r.json());
