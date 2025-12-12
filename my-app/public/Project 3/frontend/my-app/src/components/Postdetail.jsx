
import React, { useState } from "react";
import { useParams } from "react-router-dom";
import "./Postdetail.css";

function Postdetail() {
  const { id } = useParams(); 
  const [post] = useState({
    id: id,
    title: "First Blog Post",
    author: "John Doe",
    date: "October 9, 2024",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    comments: [
      { id: 1, user: "Jane Smith", text: "Nice post!" },
      { id: 2, user: "Mike Ross", text: "Thanks for sharing!" },
    ],
  });

  const [newComment, setNewComment] = useState("");
  const [comments, setComments] = useState(post.comments);

  const handleAddComment = () => {
    if (newComment.trim() === "") return;
    const newEntry = {
      id: comments.length + 1,
      user: "Guest User",
      text: newComment,
    };
    setComments([...comments, newEntry]);
    setNewComment("");
  };

  return (
    <div className="post-detail-container">
      <header className="header">
        <h2>Post Detail</h2>
      </header>

      <article className="post">
        <h3>{post.title}</h3>
        <p className="meta">
          by {post.author} • {post.date}
        </p>
        <p className="content">{post.content}</p>
      </article>

      <section className="comments">
        <h4>Comments</h4>
        {comments.map((c) => (
          <div key={c.id} className="comment">
            <strong>{c.user}:</strong> {c.text}
          </div>
        ))}

        <div className="add-comment">
          <input
            type="text"
            placeholder="Add a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
          />
          <button onClick={handleAddComment}>Post</button>
        </div>
      </section>
    </div>
  );
}

export default Postdetail;
