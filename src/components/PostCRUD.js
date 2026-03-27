import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/posts";

function PostCRUD() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [editId, setEditId] = useState(null);

  // ✅ READ (GET)
  useEffect(() => {
    axios.get(API_URL)
      .then((res) => setPosts(res.data.slice(0, 5))) // only 5 posts
      .catch((err) => console.error(err));
  }, []);

  // ✅ CREATE (POST)
  const addPost = () => {
    if (!title || !body) return alert("Enter title and body");

    axios.post(API_URL, { title, body })
      .then((res) => {
        setPosts([res.data, ...posts]);
        setTitle("");
        setBody("");
      })
      .catch((err) => console.error(err));
  };

  // ✅ UPDATE (PUT)
  const updatePost = () => {
    axios.put(`${API_URL}/${editId}`, { title, body })
      .then((res) => {
        const updated = posts.map((post) =>
          post.id === editId ? res.data : post
        );
        setPosts(updated);
        setEditId(null);
        setTitle("");
        setBody("");
      })
      .catch((err) => console.error(err));
  };

  // ✅ DELETE
  const deletePost = (id) => {
    axios.delete(`${API_URL}/${id}`)
      .then(() => {
        setPosts(posts.filter((post) => post.id !== id));
      })
      .catch((err) => console.error(err));
  };

  // Edit Button
  const editPost = (post) => {
    setEditId(post.id);
    setTitle(post.title);
    setBody(post.body);
  };

  return (
    <div>
      <h2>CRUD Operations</h2>

      {/* Form */}
      <input
        type="text"
        placeholder="Enter title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="text"
        placeholder="Enter body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />

      {editId ? (
        <button onClick={updatePost}>Update</button>
      ) : (
        <button onClick={addPost}>Add</button>
      )}

      {/* List */}
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <b>{post.title}</b> - {post.body}
            <br />

            <button onClick={() => editPost(post)}>Edit</button>
            <button onClick={() => deletePost(post.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PostCRUD;







