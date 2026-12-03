import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function GameDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [game, setGame] = useState(null);
  const [status, setStatus] = useState('Backlog');
  const [rating, setRating] = useState(8);
  const [comment, setComment] = useState('');
  const [message, setMessage] = useState('');
  const load = () => api.get('/games/' + id).then(({ data }) => setGame(data.data)).catch(e => setMessage(e.response?.data?.message || 'Could not load game'));
  useEffect(() => { load(); }, [id]);
  const addLibrary = async () => { try { await api.post('/library', { gameId: id, status }); setMessage('Added to your library'); } catch(e) { setMessage(e.response?.data?.message || 'Could not add game'); } };
  const addReview = async e => { e.preventDefault(); try { await api.post(`/games/${id}/reviews`, { rating, comment }); setComment(''); setMessage('Review saved'); load(); } catch(e) { setMessage(e.response?.data?.message || 'Could not save review'); } };
  if (!game) return <div className="loading">{message || 'Loading game…'}</div>;
  return <div className="details-page">
    <section className="details-hero" style={{ backgroundImage: game.backgroundImage || game.coverImage ? `linear-gradient(90deg, #0b0d12 8%, rgba(11,13,18,.78) 55%, rgba(11,13,18,.35)), url("${game.backgroundImage || game.coverImage}")` : '' }}>
      <div className="details-copy"><div className="eyebrow">GAME DETAILS</div><h1>{game.title}</h1><p>{game.description || 'No description has been added yet.'}</p><div className="tag-row">{(game.genre || []).map(x=><span key={x} className="pill">{x}</span>)}</div>
        <div className="detail-meta"><span>Platforms: {game.platforms?.join(', ') || 'Not listed'}</span><span>Release: {game.releaseDate ? new Date(game.releaseDate).getFullYear() : 'Unknown'}</span></div>
        {user && <div className="inline-actions"><select value={status} onChange={e=>setStatus(e.target.value)}>{['Playing','Completed','Backlog','Dropped'].map(x=><option key={x}>{x}</option>)}</select><button className="button" onClick={addLibrary}>+ Add to library</button></div>}
        {message && <p className="inline-message">{message}</p>}
      </div>
    </section>
    <section className="reviews-section"><div><div className="eyebrow">COMMUNITY</div><h2>Player reviews</h2></div>
      {user && <form className="review-form" onSubmit={addReview}><h3>Share your take</h3><label>Rating / 10<select value={rating} onChange={e=>setRating(Number(e.target.value))}>{Array.from({length:10},(_,i)=><option key={i+1} value={i+1}>{i+1}</option>)}</select></label><textarea value={comment} onChange={e=>setComment(e.target.value)} placeholder="What did you think of this game?" required maxLength="1200"/><button className="button">Publish review</button></form>}
      <div className="review-list">{game.reviews?.length ? game.reviews.map(r=><article className="review-card" key={r._id}><div className="review-top"><strong>{r.user?.name || 'Gamer'}</strong><span className="rating">{r.rating}/10</span></div><p>{r.comment}</p><small>{new Date(r.createdAt).toLocaleDateString()}</small></article>) : <p className="muted">No reviews yet. Be the first to share your thoughts.</p>}</div>
    </section>
  </div>;
}
