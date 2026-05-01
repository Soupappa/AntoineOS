import { useEffect, useState } from 'react';
import { getFractal } from '../services/api';
export const FractalPage=()=>{const[s,setS]=useState<any>();useEffect(()=>{getFractal().then(setS)},[]);if(!s)return <p>Loading</p>;return <div><h2>Fractal Map</h2><p>Patterns: {s.patterns.join(', ')||'none'}</p><ul>{s.links.map((l:any,i:number)=><li key={i}>{l.source} → {l.target}</li>)}</ul></div>}
