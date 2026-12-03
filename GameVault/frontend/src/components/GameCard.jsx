import { Link } from 'react-router-dom';
import { Heart, Plus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { useState } from 'react';

export default function GameCard({ game }) {
  const { user } = useAuth();
  const [saved, setSaved] = useState(false);
  const [message, setMessage] = useState('');
  const add = async () => {
    if (!user) { setMessage('Log in first'); return; }
    try { await api.post('/wishlist/' + game._id); setSaved(true); setMessage('Saved'); }
    catch (e) { setMessage(e.response?.data?.message || 'Could not save'); }
    setTimeout(() => setMessage(''), 1800);
  };
  return <article className="game-card">
    <Link to={`/games/${game._id}`} className="cover-link">
      <div className="cover-wrap">{game.coverImage ? <img src={game.coverImage} alt={game.title} loading="lazy"/> : <div className="cover-placeholder"><span>GAMEVAULT</span></div>}
        <span className="cover-badge">{game.genre?.[0] || 'GAME'}</span>
      </div>
      <div className="game-card-info"><h3>{game.title}</h3><p>{game.platforms?.slice(0, 2).join(' · ') || 'Multiple platforms'}</p></div>
    </Link>
    <button className={`save-game ${saved ? 'saved' : ''}`} onClick={add} aria-label="Add to wishlist"><Heart size={17} fill={saved ? 'currentColor' : 'none'}/></button>
    {message && <span className="toast-mini">{message}</span>}
  </article>;
}
