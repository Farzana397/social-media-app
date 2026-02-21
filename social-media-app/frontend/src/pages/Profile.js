import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import PostCard from '../components/PostCard';

export default function Profile() {
  const { username } = useParams();
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [isFollowing, setIsFollowing] = useState(false);

  const fetchProfile = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/users/profile/${username}`, { withCredentials: true });
      setProfile(res.data);
      setIsFollowing(res.data.followers.includes(user._id));
    } catch {
      toast.error('Profile not found');
    }
  };

  const fetchUserPosts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/posts', { withCredentials: true });
      const filtered = res.data.filter(post => post.user.username === username);
      setPosts(filtered);
    } catch {
      toast.error('Failed to load posts');
    }
  };

  useEffect(() => {
    fetchProfile();
    fetchUserPosts();
  }, [username]);

  const handleFollow = async () => {
    try {
      await axios.post(`http://localhost:5000/api/users/follow/${profile._id}`, {}, { withCredentials: true });
      fetchProfile();
      toast.success(isFollowing ? 'Unfollowed!' : 'Followed! 🎉');
    } catch {
      toast.error('Something went wrong');
    }
  };

  if (!profile) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh', fontFamily: 'DM Sans, sans-serif', color: '#999' }}>
      Loading...
    </div>
  );

  const isOwnProfile = user.username === username;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        .profile-wrapper {
          min-height: 100vh;
          background: linear-gradient(135deg, #f5f3ff 0%, #faf5ff 50%, #f0f4ff 100%);
          padding: 24px 16px 60px;
          font-family: 'DM Sans', sans-serif;
        }

        .profile-container {
          max-width: 600px;
          margin: 0 auto;
        }

        .profile-card {
          background: white;
          border-radius: 28px;
          padding: 32px;
          margin-bottom: 24px;
          box-shadow: 0 4px 30px rgba(102, 126, 234, 0.1);
          border: 1px solid rgba(102, 126, 234, 0.08);
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .profile-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 80px;
          background: linear-gradient(135deg, #667eea20, #764ba220);
        }

        .profile-avatar {
          width: 90px;
          height: 90px;
          border-radius: 50%;
          background: linear-gradient(135deg, #667eea, #764ba2);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 36px;
          font-weight: 800;
          color: white;
          margin: 20px auto 16px;
          position: relative;
          z-index: 1;
          box-shadow: 0 8px 30px rgba(102, 126, 234, 0.4);
          font-family: 'Syne', sans-serif;
        }

        .profile-username {
          font-family: 'Syne', sans-serif;
          font-size: 22px;
          font-weight: 800;
          color: #1a1a2e;
          margin-bottom: 6px;
        }

        .profile-bio {
          font-size: 14px;
          color: #888;
          margin-bottom: 24px;
        }

        .profile-stats {
          display: flex;
          justify-content: center;
          gap: 0;
          margin-bottom: 24px;
          background: #f8f7ff;
          border-radius: 16px;
          padding: 4px;
        }

        .stat-item {
          flex: 1;
          padding: 14px 10px;
          text-align: center;
          border-radius: 12px;
          transition: background 0.2s;
        }

        .stat-item:hover {
          background: white;
        }

        .stat-number {
          font-family: 'Syne', sans-serif;
          font-size: 22px;
          font-weight: 800;
          background: linear-gradient(135deg, #667eea, #764ba2);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .stat-label {
          font-size: 12px;
          color: #999;
          font-weight: 500;
          margin-top: 2px;
        }

        .follow-btn {
          padding: 12px 36px;
          border-radius: 16px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: all 0.2s;
          border: 2px solid transparent;
        }

        .follow-btn.following {
          background: white;
          color: #667eea;
          border-color: #667eea;
        }

        .follow-btn.following:hover {
          background: #fff0f0;
          border-color: #ff4757;
          color: #ff4757;
        }

        .follow-btn.not-following {
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          box-shadow: 0 4px 20px rgba(102, 126, 234, 0.35);
        }

        .follow-btn.not-following:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 25px rgba(102, 126, 234, 0.45);
        }

        .posts-section-title {
          font-family: 'Syne', sans-serif;
          font-size: 18px;
          font-weight: 700;
          color: #1a1a2e;
          margin-bottom: 16px;
        }

        .empty-posts {
          text-align: center;
          padding: 50px 20px;
          background: white;
          border-radius: 24px;
          border: 1px dashed #ddd;
          color: #bbb;
          font-size: 15px;
        }
      `}</style>

      <div className="profile-wrapper">
        <div className="profile-container">
          {/* Profile Card */}
          <div className="profile-card">
            <div className="profile-avatar">{profile.username[0].toUpperCase()}</div>
            <div className="profile-username">@{profile.username}</div>
            <div className="profile-bio">{profile.bio || 'No bio yet ✦'}</div>

            <div className="profile-stats">
              <div className="stat-item">
                <div className="stat-number">{profile.followers.length}</div>
                <div className="stat-label">Followers</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{profile.following.length}</div>
                <div className="stat-label">Following</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{posts.length}</div>
                <div className="stat-label">Posts</div>
              </div>
            </div>

            {!isOwnProfile && (
              <button
                onClick={handleFollow}
                className={`follow-btn ${isFollowing ? 'following' : 'not-following'}`}>
                {isFollowing ? 'Unfollow' : 'Follow ✦'}
              </button>
            )}
          </div>

          {/* Posts */}
          <div className="posts-section-title">Posts</div>
          {posts.length === 0
            ? <div className="empty-posts">No posts yet 🌟</div>
            : posts.map(post => <PostCard key={post._id} post={post} onUpdate={fetchUserPosts} />)
          }
        </div>
      </div>
    </>
  );
}