import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AiOutlineHome, AiFillHome, AiOutlineBell, AiFillBell, AiOutlineUser } from 'react-icons/ai';

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(0,0,0,0.06);
          padding: 0 32px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-family: 'DM Sans', sans-serif;
        }

        .nav-logo {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 22px;
          text-decoration: none;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          letter-spacing: -0.5px;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 6px;
          text-decoration: none;
          color: #666;
          font-size: 14px;
          font-weight: 500;
          padding: 8px 16px;
          border-radius: 12px;
          transition: all 0.2s ease;
        }

        .nav-link:hover {
          background: #f5f3ff;
          color: #667eea;
        }

        .nav-link.active {
          background: linear-gradient(135deg, #667eea15, #764ba215);
          color: #667eea;
          font-weight: 600;
        }

        .nav-link svg {
          font-size: 18px;
        }

        .logout-btn {
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          border: none;
          padding: 8px 20px;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: all 0.2s ease;
          margin-left: 8px;
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
        }

        .logout-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
        }

        .nav-spacer {
          height: 64px;
        }
      `}</style>

      <nav className="navbar">
        <Link to="/" className="nav-logo">Vibe✦</Link>

        {user && (
          <div className="nav-links">
            <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
              {isActive('/') ? <AiFillHome /> : <AiOutlineHome />}
              Home
            </Link>
            <Link to="/notifications" className={`nav-link ${isActive('/notifications') ? 'active' : ''}`}>
              {isActive('/notifications') ? <AiFillBell /> : <AiOutlineBell />}
              Notifications
            </Link>
            <Link to={`/profile/${user.username}`} className={`nav-link ${isActive(`/profile/${user.username}`) ? 'active' : ''}`}>
              <AiOutlineUser />
              Profile
            </Link>
            <button onClick={logout} className="logout-btn">Logout</button>
          </div>
        )}
      </nav>
      <div className="nav-spacer"></div>
    </>
  );
}