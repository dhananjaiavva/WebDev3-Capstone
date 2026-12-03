import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function Library({ wishlist = false }) {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');
  const endpoint = wishlist ? '/wishlist' : '/library';
  const load = () => api.get(endpoint).then(({ data }) => setItems(data.data)).catch(e => setError(e.response?.data?.message || 'Could not load items'));
  useEffect(() => { load(); }, [wishlist]);
  const remove = async gameId => { await api.delete(`${endpoint}/${gameId}`); load(); };
  return <div className="content-page"><div className="eyebrow">YOUR COLLECTION</div><h1>{wishlist ? 'Your wishlist.' : 'Your library.'}</h1><p className="muted">{wishlist ? 'Games you want to play someday.' : 'Every adventure, all in one place.'}</p>
    {error && <div className="notice error">{error}</div>}
    {items.length ? <div className="collection-grid">{items.map(item=>{ const game = item.game; return game && <article className="collection-card" key={item._id}><Link to={`/games/${game._id}`}><img src={game.coverImage || ''} alt={game.title}/></Link><div><h3>{game.title}</h3>{!wishlist && <span className="pill">{item.status}</span>}<button className="subtle-button" onClick={()=>remove(game._id)}>Remove</button></div></article>; })}</div> : <div className="empty-state"><div>🎮</div><h3>Nothing here yet.</h3><p>Explore the catalogue and start building your collection.</p><Link className="button" to="/">Discover games</Link></div>}
  </div>;
}
