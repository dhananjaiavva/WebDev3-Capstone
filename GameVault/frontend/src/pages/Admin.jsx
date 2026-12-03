import { useEffect, useState } from 'react';
import api from '../services/api';

const initial = { title:'', description:'', genre:'', platforms:'', coverImage:'', releaseDate:'' };
export default function Admin() {
  const [form,setForm] = useState(initial);
  const [users,setUsers] = useState([]);
  const [message,setMessage] = useState('');
  const load = () => api.get('/admin/users').then(r=>setUsers(r.data.data)).catch(()=>{});
  useEffect(()=>{load();},[]);
  const submit = async e => { e.preventDefault(); setMessage(''); try { await api.post('/games',{...form,genre:form.genre.split(',').map(x=>x.trim()).filter(Boolean),platforms:form.platforms.split(',').map(x=>x.trim()).filter(Boolean)}); setForm(initial); setMessage('Game added to catalogue'); } catch(err) { setMessage(err.response?.data?.message || 'Could not add game'); } };
  const role = async (id,role) => { try { await api.patch(`/admin/users/${id}/role`,{role}); load(); } catch(e) { setMessage(e.response?.data?.message || 'Could not update role'); } };
  return <div className="content-page"><div className="eyebrow">CONTROL ROOM</div><h1>Admin console.</h1><div className="admin-grid"><form className="panel admin-form" onSubmit={submit}><h2>Add a catalogue game</h2>{[['title','Game title'],['description','Description'],['genre','Genres (comma separated)'],['platforms','Platforms (comma separated)'],['coverImage','Cover image URL'],['releaseDate','Release date']].map(([key,label])=><label key={key}>{label}{key==='description'?<textarea value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})}/>:<input type={key==='releaseDate'?'date':'text'} value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})} required={key==='title'}/>}</label>)}<button className="button">Add game</button>{message && <p className="inline-message">{message}</p>}</form>
    <section className="panel"><h2>Manage users</h2><div className="user-table">{users.map(u=><div className="user-row" key={u._id}><div><strong>{u.name}</strong><small>{u.email}</small></div><select value={u.role} onChange={e=>role(u._id,e.target.value)}><option value="gamer">Gamer</option><option value="admin">Admin</option></select></div>)}</div></section></div></div>;
}
