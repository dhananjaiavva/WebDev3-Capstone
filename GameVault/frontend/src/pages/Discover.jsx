import { useEffect, useState } from 'react';
import { Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import api from '../services/api';
import GameCard from '../components/GameCard';

export default function Discover() {
  const [games, setGames] = useState([]);
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('');
  const [platform, setPlatform] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true); setError('');
    try {
      const { data } = await api.get('/games', { params: { search, genre, platform } });
      setGames(data.data);
    } catch (e) { setError(e.response?.data?.message || 'Could not load games. Is the backend running?'); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, [genre, platform]);
  const submit = e => { e.preventDefault(); load(); };

  return <div>
    <section className="hero">
      <div className="hero-copy"><div className="eyebrow"><Sparkles size={14}/> YOUR GAMING UNIVERSE</div>
        <h1>Every game.<br/><span>Your story.</span></h1>
        <p>Discover new worlds, build your collection and keep track of every adventure.</p>
        <form className="search-bar" onSubmit={submit}><Search size={19}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search games, titles, worlds…"/><button className="button" type="submit">Search</button></form>
      </div>
      <div className="hero-art"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="hero-controller">🎮</div><div className="floating-tag tag-one">DISCOVER</div><div className="floating-tag tag-two">COLLECT</div><div className="floating-tag tag-three">PLAY</div></div>
    </section>
    <section className="section-head"><div><div className="eyebrow">THE CATALOGUE</div><h2>Find your next <span>adventure.</span></h2></div>
      <div className="filters"><SlidersHorizontal size={16}/><select value={genre} onChange={e => setGenre(e.target.value)}><option value="">All genres</option>{['Action','Adventure','RPG','Shooter','Strategy','Indie','Sports','Puzzle','Racing'].map(x=><option key={x}>{x}</option>)}</select><select value={platform} onChange={e => setPlatform(e.target.value)}><option value="">All platforms</option>{['PC','PlayStation 5','PlayStation 4','Xbox One','Xbox Series S/X','Nintendo Switch'].map(x=><option key={x}>{x}</option>)}</select></div>
    </section>
    {loading ? <div className="loading">Loading games…</div> : error ? <div className="notice error">{error}</div> : games.length ? <div className="game-grid">{games.map(game=><GameCard key={game._id} game={game}/>)}</div> : <div className="empty-state"><div>🕹️</div><h3>Your next favourite is waiting.</h3><p>No games found. Try another search or add catalogue games as an admin.</p></div>}
  </div>;
}
