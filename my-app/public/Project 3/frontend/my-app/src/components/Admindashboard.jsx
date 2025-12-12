
import React, { useState } from "react";
import "./Admindashboard.css";

function Admindashboard() {
  const [tab, setTab] = useState("posts");

  // dummy data
  const users = [
    { id: 1, name: "John Doe", email: "john@example.com" },
    { id: 2, name: "Jane Smith", email: "jane@example.com" },
  ];

  const posts = [
    { id: 1, title: "First Blog Post", author: "John Doe", likes: 9 },
    { id: 2, title: "Another Post", author: "Jane Smith", likes: 5 },
  ];

  const comments = [
    { id: 1, text: "Great post!", author: "Alice" },
    { id: 2, text: "Thanks for sharing!", author: "Bob" },
  ];

  return (
    <div className="admin-dashboard">
      <header className="header">
        <h2>Admin Dashboard</h2>
      </header>

      {/* Tabs */}
      <div className="tabs">
        <button onClick={() => setTab("users")} className={tab === "users" ? "active" : ""}>Users</button>
        <button onClick={() => setTab("posts")} className={tab === "posts" ? "active" : ""}>Posts</button>
        <button onClick={() => setTab("comments")} className={tab === "comments" ? "active" : ""}>Comments</button>
      </div>

      {/* Content */}
      <div className="tab-content">
        {tab === "users" && (
          <div className="card-list">
            {users.map((u) => (
              <div key={u.id} className="card">
                <p><strong>{u.name}</strong></p>
                <p>{u.email}</p>
                <button>Delete</button>
              </div>
            ))}
          </div>
        )}

        {tab === "posts" && (
          <div className="card-list">
            {posts.map((p) => (
              <div key={p.id} className="card">
                <p><strong>{p.title}</strong></p>
                <p>By {p.author}</p>
                <p>❤️ {p.likes}</p>
                <button>Delete</button>
              </div>
            ))}
          </div>
        )}

        {tab === "comments" && (
          <div className="card-list">
            {comments.map((c) => (
              <div key={c.id} className="card">
                <p>"{c.text}"</p>
                <p>- {c.author}</p>
                <button>Delete</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Admindashboard;
