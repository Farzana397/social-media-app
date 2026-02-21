import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { AiFillHeart, AiOutlineHeart, AiOutlineDelete } from 'react-icons/ai';
import { FaRegComment } from 'react-icons/fa';

export default function PostCard({ post, onUpdate }) {
  const { user } = useAuth();
  const [comment, setComment] = useState('');
  const [showComments, setShowComments] = useState(false);
  const isLiked = post.likes.includes(user._id);
  const isOwner = post.user._id === user._id;

  const handleLike = async () => {
    await axios.put(`http://localhost:5000/api/posts/like/${post._id}`, {}, { withCredentials: true });
    onUpdate();
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    await axios.post(`http://localhost:5000/api/posts/comment/${post._id}`, { text: comment }, { withCredentials: true });
    setComment('');
    onUpdate();
  };

  const handleDelete = async () => {
    if (window.confirm('Delete this post?')) {
      await axios.delete(`http://localhost:5000/api/posts/${post._id}`, { withCredentials: true });
      onUpdate();
    }
  };

  const timeAgo = (date) => {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    if (seconds < 60) return 'just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&display=swap');

        .post-card {
          background: white;
          border-radius: 20px;
          padding: 20px;
          margin-bottom: 16px;
          border: 1px solid rgba(0,0,0,0.06);
          box-shadow: 0 2px 20px rgba(0,0,0,0.04);
          transition: box-shadow 0.2s ease;
          font-family: 'DM Sans', sans-serif;
        }

        .post-card:hover {
          box-shadow: 0 4px 30px rgba(0,0,0,0.08);
        }

        .post-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 14px;
        }

        .post-user-info {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
        }

        .post-avatar {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: linear-gradient(135deg, #667eea, #764ba2);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 700;
          font-size: 16px;
          flex-shrink: 0;
        }

        .post-username {
          font-weight: 600;
          color: #1a1a2e;
          font-size: 15px;
        }

        .post-time {
          font-size: 12px;
          color: #999;
          margin-top: 1px;
        }

        .post-delete-btn {
          background: none;
          border: none;
          color: #ccc;
          cursor: pointer;
          padding: 6px;
          border-radius: 8px;
          transition: all 0.2s;
          font-size: 18px;
        }

        .post-delete-btn:hover {
          color: #ff4757;
          background: #fff0f0;
        }

        .post-content {
          font-size: 15px;
          color: #333;
          line-height: 1.6;
          margin-bottom: 16px;
        }

        .post-actions {
          display: flex;
          align-items: center;
          gap: 20px;
          padding-top: 14px;
          border-top: 1px solid #f0f0f0;
        }

        .action-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 500;
          color: #888;
          transition: all 0.2s;
          background: none;
          border: none;
          font-family: 'DM Sans', sans-serif;
          padding: 6px 10px;
          border-radius: 10px;
        }

        .action-btn:hover {
          background: #f8f8f8;
          color: #555;
        }

        .like-btn.liked {
          color: #ff4757;
        }

        .like-btn svg {
          font-size: 20px;
          transition: transform 0.2s;
        }

        .like-btn:hover svg {
          transform: scale(1.2);
        }

        .comment-section {
          margin-top: 14px;
          padding-top: 14px;
          border-top: 1px solid #f0f0f0;
        }

        .comment-item {
          display: flex;
          gap: 8px;
          margin-bottom: 10px;
          align-items: flex-start;
        }

        .comment-avatar {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: linear-gradient(135deg, #667eea, #764ba2);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 11px;
          font-weight: 700;
          flex-shrink: 0;
        }

        .comment-bubble {
          background: #f8f7ff;
          border-radius: 12px;
          padding: 8px 12px;
          flex: 1;
        }

        .comment-author {
          font-weight: 600;
          font-size: 13px;
          color: #667eea;
        }

        .comment-text {
          font-size: 13px;
          color: #444;
          margin-top: 2px;
        }

        .comment-form {
          display: flex;
          gap: 8px;
          margin-top: 10px;
        }

        .comment-input {
          flex: 1;
          padding: 9px 14px;
          border: 1.5px solid #eee;
          border-radius: 12px;
          font-size: 13px;
          font-family: 'DM Sans', sans-serif;
          outline: none;
          transition: border-color 0.2s;
          background: #fafafa;
        }

        .comment-input:focus {
          border-color: #667eea;
          background: white;
        }

        .comment-submit {
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          border: none;
          padding: 9px 18px;
          border-radius: 12px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: opacity 0.2s;
        }

        .comment-submit:hover {
          opacity: 0.9;
        }
      `}</style>

      <div className="post-card">
        <div className="post-header">
          <Link to={`/profile/${post.user.username}`} className="post-user-info">
            <div className="post-avatar">{post.user.username[0].toUpperCase()}</div>
            <div>
              <div className="post-username">{post.user.username}</div>
              <div className="post-time">{timeAgo(post.createdAt)}</div>
            </div>
          </Link>
          {isOwner && (
            <button className="post-delete-btn" onClick={handleDelete}>
              <AiOutlineDelete />
            </button>
          )}
        </div>

        <div className="post-content">{post.content}</div>

        <div className="post-actions">
          <button className={`action-btn like-btn ${isLiked ? 'liked' : ''}`} onClick={handleLike}>
            {isLiked ? <AiFillHeart /> : <AiOutlineHeart />}
            {post.likes.length} {post.likes.length === 1 ? 'Like' : 'Likes'}
          </button>
          <button className="action-btn" onClick={() => setShowComments(!showComments)}>
            <FaRegComment />
            {post.comments.length} Comments
          </button>
        </div>

        {showComments && (
          <div className="comment-section">
            {post.comments.map((c, i) => (
              <div key={i} className="comment-item">
                <div className="comment-avatar">{c.user?.username?.[0]?.toUpperCase()}</div>
                <div className="comment-bubble">
                  <div className="comment-author">{c.user?.username}</div>
                  <div className="comment-text">{c.text}</div>
                </div>
              </div>
            ))}
            <form onSubmit={handleComment} className="comment-form">
              <input
                className="comment-input"
                placeholder="Write a comment..."
                value={comment}
                onChange={e => setComment(e.target.value)}
              />
              <button type="submit" className="comment-submit">Post</button>
            </form>
          </div>
        )}
      </div>
    </>
  );
}