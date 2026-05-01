import { useEffect, useState } from 'react';
import { getHistory, getTasks, planCommand, runTask } from './services/api';
import type { TaskModule, TaskRunRecord } from './types';

export default function App() {
  const [tasks, setTasks] = useState<TaskModule[]>([]);
  const [history, setHistory] = useState<TaskRunRecord[]>([]);
  const [command, setCommand] = useState('cherche tous les SVG FINK de mai');
  const [log, setLog] = useState('');

  const refresh = async () => { setTasks(await getTasks()); setHistory(await getHistory()); };
  useEffect(() => { refresh(); }, []);

  const handleCommand = async () => {
    const plan = await planCommand(command);
    setLog(`Plan: ${JSON.stringify(plan, null, 2)}`);
  };

  return <div style={{background:'#0c0f14',color:'#e9eef8',minHeight:'100vh',padding:24,fontFamily:'Inter, sans-serif'}}>
    <h1>ANTOINE BUTLER</h1>
    <p>Régisseur local orienté exécution.</p>
    <section><h3>Command Bar (Ollama)</h3>
      <input value={command} onChange={(e)=>setCommand(e.target.value)} style={{width:'70%'}} />
      <button onClick={handleCommand}>Interpréter</button>
      <pre>{log}</pre>
    </section>
    <section><h3>Task Center</h3>{tasks.map(t=><div key={t.id}><b>{t.name}</b> ({t.category}) [{t.risk}] <button onClick={async()=>{await runTask(t.id,{}, t.risk==='sensitive'); await refresh();}}>Run</button></div>)}</section>
    <section><h3>Historique</h3>{history.map(h=><div key={h.id}>{h.createdAt} - {h.taskId} - {h.result.summary}</div>)}</section>
  </div>;
}
