import { useEffect, useState } from 'react';
import { getLLM } from '../services/api';
export const SettingsPage=()=>{const[s,setS]=useState<any>();useEffect(()=>{getLLM().then(setS)},[]);if(!s)return <p>Loading</p>;return <div><h2>Settings</h2><p>Provider actif: {s.activeProvider}</p><p>Disponibles: {s.providers.join(', ')}</p></div>}
