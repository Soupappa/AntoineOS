import { useEffect, useState } from 'react';
import { getDashboard } from '../services/api';
export const DashboardPage=()=>{const[d,setD]=useState<any>();useEffect(()=>{getDashboard().then(setD)},[]);if(!d)return <p>Loading</p>;return <div><h1>ANTOINE OS</h1><p>Focus du jour: {d.priority.mostPromisingFront?.name||'n/a'}</p><p>Quick win: {d.priority.quickWin20min}</p><p>Danger dispersion: {d.priority.dispersionRisk}</p><div className='grid'>{d.fronts.map((f:any)=><article key={f.id}><h3>{f.name}</h3><p>{f.state}</p><strong>Momentum {f.momentum}</strong></article>)}</div></div>}
