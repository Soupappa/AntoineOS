import { Link, Route, Routes } from 'react-router-dom';
import { DashboardPage } from './pages/DashboardPage';
import { FrontsPage } from './pages/FrontsPage';
import { MemoryPage } from './pages/MemoryPage';
import { FractalPage } from './pages/FractalPage';
import { SettingsPage } from './pages/SettingsPage';

export const App=()=> <div className='app'><nav>{['/','/fronts','/memory','/fractal','/settings'].map((p,i)=><Link key={p} to={p}>{['Home','Fronts','Memory','Fractal','Settings'][i]}</Link>)}</nav><Routes><Route path='/' element={<DashboardPage/>}/><Route path='/fronts' element={<FrontsPage/>}/><Route path='/memory' element={<MemoryPage/>}/><Route path='/fractal' element={<FractalPage/>}/><Route path='/settings' element={<SettingsPage/>}/></Routes></div>
