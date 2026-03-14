import React, { useState, useEffect } from "react";
import axios from "axios";

function FakePostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [userIdFilter, setUserIdFilter] = useState("");

  const fetchPosts = () => {
    setLoading(true);
    axios.get("https://dummyjson.com/posts")
      .then((res) => setPosts(res.data.posts))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const filteredPosts = userIdFilter
    ? posts.filter((p) => p.userId === parseInt(userIdFilter))
    : posts;

  return (
    <div>
      <h3>Fake API Posts</h3>
      <div>
        <label>Filter by User ID: </label>
        <input type="number" value={userIdFilter} onChange={(e) => setUserIdFilter(e.target.value)} />
        <button onClick={fetchPosts}>Refresh</button>
      </div>
      {loading && <p>Loading posts...</p>}
      {error && <p>Error: {error}</p>}
      <ul>
        {filteredPosts.map((p) => (
          <li key={p.id}><b>{p.title}</b>: {p.body}</li>
        ))}
      </ul>
    </div>
  );
}

export default FakePostList;