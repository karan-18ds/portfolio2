import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./Homefeed.css";

function Homefeed() {
  const [posts, setPosts] = useState([]);
  const [commentText, setCommentText] = useState({});
  const [likes, setLikes] = useState({});
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem("isAuthenticated") === "true"
  );
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user") || "null")
  );

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = () => {
    API.get("/posts")
      .then((res) => {
        setPosts(res.data);
        // Initialize likes count for each post
        const likesState = {};
        res.data.forEach(post => {
          fetchLikesCount(post.id);
        });
      })
      .catch((err) => console.error(err));
  };

  const fetchLikesCount = async (postId) => {
    try {
      const res = await API.get(`/posts/${postId}/likes/`);
      setLikes(prev => ({ ...prev, [postId]: res.data.likes_count }));
    } catch (err) {
      console.error("Error fetching likes:", err);
    }
  };

  const handleLike = async (postId) => {
    try {
      const res = await API.post(`/posts/${postId}/like/`);
      await fetchLikesCount(postId); // Refresh likes count
    } catch (err) {
      console.error("Error liking post:", err);
    }
  };

  const handleComment = async (postId) => {
    const content = commentText[postId];
    if (!content.trim()) return;

    try {
      await API.post(`/posts/${postId}/comments/`, { content });
      setCommentText(prev => ({ ...prev, [postId]: "" }));
      fetchPosts(); // Refresh posts to show new comment
    } catch (err) {
      console.error("Error adding comment:", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("isAuthenticated");
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <div className="home-container">
      <div className="navbar">
        <h2>Blog App</h2>
        <nav>
          {isAuthenticated ? (
            <>
              <span className="user-welcome">Welcome, {user?.name}!</span>
              <Link to="/create">Create Post✍️</Link>
              <button onClick={handleLogout} className="logout-btn">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup">Sign Up</Link>
            </>
          )}
        </nav>
      </div>
      <h1>All Blog Posts</h1>
      {posts.map((post) => (
        <div key={post.id} className="post">
          <h2>{post.title}</h2>
          {post.image_url && (
            <img 
              src={`http://127.0.0.1:8000${post.image_url}`} 
              alt={post.title}
              className="post-image"
            />
          )}
          <p>{post.content}</p>
          
          {/* Like Button */}
          <div className="post-actions">
            <button 
              className="like-btn"
              onClick={() => handleLike(post.id)}
            >
              ❤️ {likes[post.id] || 0} Likes
            </button>
          </div>

          {/* Comments Section */}
          <div className="comments-section">
            <h4>Comments ({post.comments.length}):</h4>
            {post.comments.map((c) => (
              <div key={c.id} className="comment">
                <p>{c.content}</p>
              </div>
            ))}
            
            {/* Add Comment Form */}
            <div className="add-comment">
              <input
                type="text"
                placeholder="Add a comment..."
                value={commentText[post.id] || ""}
                onChange={(e) => setCommentText(prev => ({
                  ...prev,
                  [post.id]: e.target.value
                }))}
                className="comment-input"
              />
              <button 
                onClick={() => handleComment(post.id)}
                className="comment-btn"
              >
                Comment
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Homefeed;
