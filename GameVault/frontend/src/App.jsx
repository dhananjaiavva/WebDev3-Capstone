import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Discover from './pages/Discover';
import Auth from './pages/Auth';
import GameDetails from './pages/GameDetails';
import Library from './pages/Library';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';
import './styles.css';

function RoutedApp() {
  return <Routes><Route element={<Layout/>}><Route index element={<Discover/>}/><Route path="games/:id" element={<GameDetails/>}/><Route path="login" element={<Auth mode="login"/>}/><Route path="register" element={<Auth mode="register"/>}/>
    <Route element={<ProtectedRoute/>}><Route path="library" element={<Library/>}/><Route path="wishlist" element={<Library wishlist/>}/><Route path="dashboard" element={<Dashboard/>}/></Route>
    <Route element={<ProtectedRoute admin/>}><Route path="admin" element={<Admin/>}/></Route>
    <Route path="*" element={<div className="empty-state"><h2>Page not found</h2><a href="/">Return home</a></div>}/>
  </Route></Routes>;
}
export default function App() { return <AuthProvider><BrowserRouter><RoutedApp/></BrowserRouter></AuthProvider>; }
