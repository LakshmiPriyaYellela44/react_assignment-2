import React, { useState, useMemo } from "react";
import "./AdminPage.css";
import useFetch from "../hooks/useFetch";

export default function AdminPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUserId, setSelectedUserId] = useState(null);

  
  const {
    data: users = [],
    loading: loadingUsers,
    error: usersError,
  } = useFetch("https://jsonplaceholder.typicode.com/users", []);

  
  const {
    data: posts = [],
    loading: loadingPosts,
    error: postsError,
  } = useFetch(
    selectedUserId
      ? `https://jsonplaceholder.typicode.com/posts?userId=${selectedUserId}`
      : null,
    [selectedUserId]
  );

  
  const filteredUsers = useMemo(() => {
    if (!Array.isArray(users)) return [];
    console.log(searchTerm)
    return users.filter(
      (u) =>
        
        u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [users, searchTerm]);

  return (
    <div className="admin-page">
      <h1>Admin Dashboard</h1>

      
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      
      <div className="user-list-container">
        <h2>Users</h2>

        {loadingUsers && <p>Loading users...</p>}
        {usersError && <p className="error">Error loading users: {usersError}</p>}

        <ul className="user-list">
          {Array.isArray(filteredUsers) &&
            filteredUsers.map((user) => (
              <li
                key={user.id}
                className={selectedUserId === user.id ? "selected" : ""}
                onClick={() => setSelectedUserId(user.id)}
              >
                <strong>{user.name}</strong>
                <p>{user.email}</p>
              </li>
            ))}
        </ul>
      </div>

      
      <div className="posts-section">
        {selectedUserId && (
          <>
            <h2>User {selectedUserId}'s Posts</h2>
            {loadingPosts && <p>Loading posts...</p>}
            {postsError && <p className="error">Error loading posts: {postsError}</p>}

            <ul className="post-list">
              {Array.isArray(posts) &&
                posts.map((post) => (
                  <li key={post.id}>
                    <h3>{post.title}</h3>
                    <p>{post.body}</p>
                  </li>
                ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
