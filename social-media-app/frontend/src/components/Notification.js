import { useState, useEffect } from 'react';
import axios from 'axios';
import { AiFillHeart, AiOutlineMessage, AiOutlineUserAdd } from 'react-icons/ai';

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/notifications', { withCredentials: true });
      setNotifications(res.data);
    } catch {
      console.log('Failed to load notifications');
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async () => {
    try {
      await axios.put('http://localhost:5000/api/notifications/read', {}, { withCredentials: true });
      fetchNotifications();
    } catch {
      console.log('Failed to mark as read');
    }
  };

  useEffect(() => { fetchNotifications(); }, []);

  const getIcon = (type) => {
    if (type === 'like') return <AiFillHeart color="#ff4757" size={16} />;
    if (type === 'comment') return <AiOutlineMessage color="#667eea" size={16} />;
    if (type === 'follow') return <AiOutlineUserAdd color="#2ed573" size={16} />;
  };

  const getIconBg = (type) => {
    if (type === 'like') return '#fff0f2';
    if (type === 'comment') return '#f0f0ff';
    if (type === 'follow') return '#f0fff4';
  };

  const getText = (type) => {
    if (type === 'like') return 'liked your post';
    if (type === 'comment') return 'commented on your post';
    if (type === 'follow') return 'started following you';
  };

  const timeAgo = (date) => {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    if (seconds < 60) return 'just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        .notif-wrapper {
          min-height: 100vh;
          background: linear-gradient(135deg, #f5f3ff 0%, #faf5ff 50%, #f0f4ff 100%);
          padding: 24px 16px 60px;
          font-family: 'DM Sans', sans-serif;
        }

        .notif-container {
          max-width: 600px;
          margin: 0 auto;
        }

        .notif-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .notif-title-wrap {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .notif-title {
          font-family: 'Syne', sans-serif;
          font-size: 28px;
          font-weight: 800;
          background: linear-gradient(135deg, #667eea, #764ba2);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .unread-badge {
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          font-size: 12px;
          font-weight: 700;
          padding: 3px 10px;
          border-radius: 20px;
        }

        .mark-read-btn {
          background: white;
          border: 1.5px solid #667eea;
          color: #667eea;
          padding: 8px 18px;
          border-radius: 12px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: all 0.2s;
        }

        .mark-read-btn:hover {
          background: #667eea;
          color: white;
        }

        .notif-item {
          background: white;
          border-radius: 18px;
          padding: 16px;
          margin-bottom: 10px;
          display: flex;
          align-items: center;
          gap: 12px;
          border: 1px solid rgba(0,0,0,0.05);
          box-shadow: 0 2px 15px rgba(0,0,0,0.04);
          transition: all 0.2s;
          position: relative;
        }

        .notif-item:hover {
          box-shadow: 0 4px 25px rgba(102, 126, 234, 0.1);
          transform: translateX(3px);
        }

        .notif-item.unread {
          border-left: 3px solid #667eea;
          background: #fdfcff;
        }

        .notif-icon-wrap {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .notif-avatar {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: linear-gradient(135deg, #667eea, #764ba2);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 700;
          font-size: 17px;
          flex-shrink: 0;
          font-family: 'Syne', sans-serif;
        }

        .notif-text {
          flex: 1;
        }

        .notif-main {
          font-size: 14px;
          color: #333;
          line-height: 1.4;
        }

        .notif-username {
          font-weight: 700;
          color: #1a1a2e;
        }

        .notif-time {
          font-size: 12px;
          color: #bbb;
          margin-top: 3px;
        }

        .unread-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: linear-gradient(135deg, #667eea, #764ba2);
          flex-shrink: 0;
        }

        .empty-state {
          text-align: center;
          padding: 80px 20px;
          background: white;
          border-radius: 28px;
          border: 1px dashed #ddd;
        }

        .empty-emoji {
          font-size: 52px;
          margin-bottom: 14px;
        }

        .empty-text {
          font-size: 16px;
          color: #bbb;
        }

        .loading-state {
          text-align: center;
          padding: 80px;
          color: #bbb;
        }
      `}</style>

      <div className="notif-wrapper">
        <div className="notif-container">
          <div className="notif-header">
            <div className="notif-title-wrap">
              <h2 className="notif-title">Notifications</h2>
              {unreadCount > 0 && <span className="unread-badge">{unreadCount} new</span>}
            </div>
            {unreadCount > 0 && (
              <button className="mark-read-btn" onClick={markAsRead}>
                Mark all read
              </button>
            )}
          </div>

          {loading ? (
            <div className="loading-state">Loading...</div>
          ) : notifications.length === 0 ? (
            <div className="empty-state">
              <div className="empty-emoji">🔔</div>
              <div className="empty-text">No notifications yet</div>
            </div>
          ) : (
            notifications.map(n => (
              <div key={n._id} className={`notif-item ${!n.read ? 'unread' : ''}`}>
                <div className="notif-icon-wrap" style={{ background: getIconBg(n.type) }}>
                  {getIcon(n.type)}
                </div>
                <div className="notif-avatar">{n.from?.username?.[0]?.toUpperCase()}</div>
                <div className="notif-text">
                  <div className="notif-main">
                    <span className="notif-username">{n.from?.username}</span> {getText(n.type)}
                  </div>
                  <div className="notif-time">{timeAgo(n.createdAt)}</div>
                </div>
                {!n.read && <div className="unread-dot"></div>}
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}