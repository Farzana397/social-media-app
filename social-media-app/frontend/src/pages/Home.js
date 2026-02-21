import { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import PostCard from '../components/PostCard';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    const res = await axios.get('http://localhost:5000/api/posts', { withCredentials: true });
    setPosts(res.data);
    setLoading(false);
  };

  useEffect(() => { fetchPosts(); }, []);

  const handlePost = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    try {
      await axios.post('http://localhost:5000/api/posts', { content }, { withCredentials: true });
      setContent('');
      fetchPosts();
      toast.success('Posted! 🎉');
    } catch {
      toast.error('Failed to post');
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        .home-wrapper {
          min-height: 100vh;
          background: linear-gradient(135deg, #f5f3ff 0%, #faf5ff 50%, #f0f4ff 100%);
          padding: 24px 16px 60px;
          font-family: 'DM Sans', sans-serif;
        }

        .home-container {
          max-width: 600px;
          margin: 0 auto;
        }

        .home-title {
          font-family: 'Syne', sans-serif;
          font-size: 28px;
          font-weight: 800;
          background: linear-gradient(135deg, #667eea, #764ba2);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 20px;
        }

        .create-post-card {
          background: white;
          border-radius: 24px;
          padding: 20px;
          margin-bottom: 24px;
          box-shadow: 0 4px 30px rgba(102, 126, 234, 0.1);
          border: 1px solid rgba(102, 126, 234, 0.1);
        }

        .create-post-label {
          font-size: 13px;
          font-weight: 600;
          color: #999;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          margin-bottom: 10px;
        }

        .create-post-textarea {
          width: 100%;
          padding: 14px;
          border: 1.5px solid #eee;
          border-radius: 16px;
          font-size: 15px;
          font-family: 'DM Sans', sans-serif;
          resize: none;
          outline: none;
          min-height: 100px;
          background: #fafafa;
          transition: all 0.2s;
          box-sizing: border-box;
          color: #333;
          line-height: 1.6;
        }

        .create-post-textarea:focus {
          border-color: #667eea;
          background: white;
          box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.08);
        }

        .create-post-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 12px;
        }

        .char-count {
          font-size: 12px;
          color: #bbb;
        }

        .post-btn {
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          border: none;
          padding: 10px 28px;
          border-radius: 14px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: all 0.2s;
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
        }

        .post-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
        }

        .post-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          transform: none;
        }

        .feed-label {
          font-size: 13px;
          font-weight: 600;
          color: #999;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          margin-bottom: 14px;
        }

        .loading-state {
          text-align: center;
          padding: 60px;
          color: #999;
          font-size: 15px;
        }

        .empty-state {
          text-align: center;
          padding: 60px 20px;
          background: white;
          border-radius: 24px;
          border: 1px dashed #ddd;
        }

        .empty-emoji {
          font-size: 48px;
          margin-bottom: 12px;
        }

        .empty-text {
          font-size: 16px;
          color: #999;
        }
      `}</style>

      <div className="home-wrapper">
        <div className="home-container">
          <h1 className="home-title">Your Feed ✦</h1>

          {/* Create Post */}
          <div className="create-post-card">
            <div className="create-post-label">Share something</div>
            <form onSubmit={handlePost}>
              <textarea
                className="create-post-textarea"
                placeholder="What's on your mind today?"
                value={content}
                onChange={e => setContent(e.target.value)}
              />
              <div className="create-post-footer">
                <span className="char-count">{content.length} characters</span>
                <button type="submit" className="post-btn" disabled={!content.trim()}>
                  Post ✦
                </button>
              </div>
            </form>
          </div>

          {/* Feed */}
          <div className="feed-label">Recent Posts</div>

          {loading ? (
            <div className="loading-state">Loading posts...</div>
          ) : posts.length === 0 ? (
            <div className="empty-state">
              <div className="empty-emoji">🌟</div>
              <div className="empty-text">No posts yet. Be the first to post!</div>
            </div>
          ) : (
            posts.map(post => <PostCard key={post._id} post={post} onUpdate={fetchPosts} />)
          )}
        </div>
      </div>
    </>
  );
}