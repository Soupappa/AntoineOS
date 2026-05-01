import { useEffect, useState } from 'react';
import { getMemory, saveMemory } from '../services/api';
export const MemoryPage=()=>{const[m,setM]=useState<any>();const[notes,setNotes]=useState('');useEffect(()=>{getMemory().then((x:any)=>{setM(x);setNotes((x.notes||[]).join('\n'))})},[]);if(!m)return <p>Loading</p>;return <div><h2>Memory</h2><textarea value={notes} onChange={e=>setNotes(e.target.value)} rows={10}/><button onClick={async()=>setM(await saveMemory({...m,notes:notes.split('\n')}))}>Save</button></div>}
