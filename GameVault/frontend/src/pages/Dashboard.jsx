import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Gamepad2, Clock3, Heart, Star } from 'lucide-react';
import api from '../services/api';

export default function Dashboard() {
  const [data, setData] = useState(null);
  useEffect(() => { api.get('/dashboard').then(r=>setData(r.data)).catch(()=>{}); }, []);
  if (!data) return <div className="loading">Loading dashboard…</div>;
  const s = data.stats;
  const cards = [{label:'Games collected',value:s.totalGames,icon:Gamepad2},{label:'Hours played',value:s.totalHours,icon:Clock3},{label:'Wishlist',value:s.wishlist,icon:Heart},{label:'Reviews',value:s.reviews,icon:Star}];
  const chart = [{name:'Playing',value:s.playing},{name:'Completed',value:s.completed},{name:'Backlog',value:s.backlog},{name:'Dropped',value:s.dropped}];
  return <div className="content-page"><div className="eyebrow">PLAYER OVERVIEW</div><h1>Your gaming pulse.</h1><p className="muted">A snapshot of your personal gaming universe.</p>
    <div className="stat-grid">{cards.map(({label,value,icon:Icon})=><div className="stat-card" key={label}><Icon size={20}/><span>{label}</span><strong>{value}</strong></div>)}</div>
    <div className="dashboard-grid"><section className="panel"><h2>Library breakdown</h2><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><BarChart data={chart}><XAxis dataKey="name" stroke="#858b9b"/><YAxis allowDecimals={false} stroke="#858b9b"/><Tooltip contentStyle={{background:'#171b25',border:'1px solid #303748',borderRadius:12}}/><Bar dataKey="value" fill="#a5f36d" radius={[6,6,0,0]}/></BarChart></ResponsiveContainer></div></section>
      <section className="panel"><h2>Recently updated</h2>{data.recentGames.length ? data.recentGames.map(item=><div className="recent-row" key={item._id}><img src={item.game?.coverImage} alt=""/><div><strong>{item.game?.title}</strong><small>{item.status} · {item.hoursPlayed} hrs</small></div></div>) : <p className="muted">Add games to your library to see activity.</p>}<Link className="text-link" to="/library">View full library →</Link></section></div>
  </div>;
}
