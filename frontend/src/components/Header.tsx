import React, { useEffect, useState } from 'react';
import { Home, Compass, Heart, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getMyHostMetrics } from '@/lib/api';

const Header = () => {
  const [role, setRole] = useState<'host'|'user'|null>(null);
  const [name, setName] = useState<string | null>(null);
  const [unreadVisits, setUnreadVisits] = useState<number>(0);
  const [unreadReviews, setUnreadReviews] = useState<number>(0);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;
      const payload = JSON.parse(atob(token.split('.')[1] || ''));
      const r = payload?.role === 'host' ? 'host' : 'user';
      setRole(r);
      setName(payload?.username || null);
    } catch {}
  }, []);

  useEffect(() => {
    const loadCounts = async () => {
      if (role !== 'host') return;
      try {
        const data = await getMyHostMetrics();
        const uv = (data.notifications.recentVisits || []).filter(v => !v.seen).length;
        const ur = (data.notifications.recentReviews || []).filter(r => !r.seen).length;
        setUnreadVisits(uv);
        setUnreadReviews(ur);
      } catch {}
    };
    // eslint-disable-next-line @typescript-eslint/no-floating-promises
    loadCounts();
  }, [role]);

  return (
    <header className="sticky top-0 z-50 bg-card/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-2xl bg-gradient-primary shadow-card flex items-center justify-center">
              <span className="text-primary-foreground font-semibold">B</span>
            </div>
            <span className="text-xl font-semibold tracking-tight">Bunker</span>
            {role === 'host' && (
              <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-800 border border-green-200">Host</span>
            )}
          </Link>

          {/* Primary nav with icons */}
          <nav className="hidden md:flex items-center gap-2 bg-white/70 border border-border rounded-full px-2 py-1 shadow-sm">
            <Link to="/" className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-secondary transition-colors">
              <Home className="w-4 h-4" />
              <span className="text-sm">Home</span>
            </Link>
            <Link to="/explore" className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-secondary transition-colors">
              <Compass className="w-4 h-4" />
              <span className="text-sm">Explore</span>
            </Link>
            <Link to="/favorites" className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-secondary transition-colors">
              <Heart className="w-4 h-4" />
              <span className="text-sm">Favorites</span>
            </Link>
            <div className="relative">
            <Link to="/profile" className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-secondary transition-colors" onMouseEnter={()=>setMenuOpen(true)} onMouseLeave={()=>setMenuOpen(false)}>
              <User className="w-4 h-4" />
              <span className="text-sm">Profile{role === 'host' ? ' (Host)' : ''}</span>
              {role === 'host' && (unreadVisits + unreadReviews > 0) && (
                <span className="ml-2 text-[10px] px-1.5 py-0.5 rounded-full bg-red-100 text-red-700 border border-red-200">
                  {unreadVisits + unreadReviews}
                </span>
              )}
            </Link>
            {role === 'host' && menuOpen && (
              <div className="absolute right-0 mt-1 w-56 bg-white border border-border rounded-lg shadow-lg p-2" onMouseEnter={()=>setMenuOpen(true)} onMouseLeave={()=>setMenuOpen(false)}>
                <div className="px-2 py-1 text-xs text-muted-foreground">Host actions</div>
                <Link to="/profile" className="block px-2 py-1 rounded hover:bg-secondary">
                  Host Dashboard {unreadVisits + unreadReviews > 0 ? `(${unreadVisits + unreadReviews})` : ''}
                </Link>
                <Link to="/become-host" className="block px-2 py-1 rounded hover:bg-secondary">Add hostel</Link>
              </div>
            )}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;