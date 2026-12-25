import { useEffect, useState } from "react";
import "./App.css";

const API = "https://jsonplaceholder.typicode.com/posts";

// JSONPlaceholder accepts writes but does not keep them, and answers every new post
// with id 101. Posts made here get their own id and are then edited locally.
let localCount = 0;
const newLocalId = () => `local-${++localCount}`;
const isLocal = (id) => String(id).startsWith("local-");

const readJson = (response) => {
  if (!response.ok) throw new Error(`Request failed (${response.status})`);
  return response.json();
};

function App() {
  const [posts, setPosts] = useState([]);
  const [newPosts, setNewPosts] = useState({ title: "", body: "" });
  const [error, setError] = useState("");
  const showError = (error) => setError(error.message);
  useEffect(() => {
    fetch(API)
      .then(readJson)
      .then((data) => setPosts(data.slice(0, 5)))
      .catch(showError);
  }, []);
  const handleCreate = () => {
    if (!newPosts.title.trim() || !newPosts.body.trim()) {
      setError("Enter a title and some text first.");
      return;
    }
    setError("");
    fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: newPosts.title,
        body: newPosts.body,
        userId: 1,
      }),
    })
      .then(readJson)
      .then((data) => {
        setPosts((current) => [{ ...data, id: newLocalId() }, ...current]);
        setNewPosts({ title: "", body: "" });
      })
      .catch(showError);
  };

  const handleUpdate = (id, currTitle) => {
    const newTitle = prompt("Enter new Title", currTitle);
    if (newTitle) {
      const saveTitle = () =>
        setPosts((current) =>
          current.map((post) =>
            post.id === id ? { ...post, title: newTitle } : post
          )
        );
      if (isLocal(id)) {
        saveTitle();
        return;
      }
      fetch(`${API}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id,
          title: newTitle,
          body: posts.find((post) => post.id === id).body,
          userId: 1,
        }),
      })
        .then(readJson)
        .then(saveTitle)
        .catch(showError);
    }
  };

  const handleDelete = (id) => {
    const remove = () =>
      setPosts((current) => current.filter((post) => post.id !== id));
    if (isLocal(id)) {
      remove();
      return;
    }
    fetch(`${API}/${id}`, { method: "DELETE" })
      .then(readJson)
      .then(remove)
      .catch(showError);
  };
  return (
    <>
      <h2>Create Posts</h2>
      <input
        type="text"
        placeholder="Enter title here"
        value={newPosts.title}
        onChange={(e) => setNewPosts({ ...newPosts, title: e.target.value })}
      />
      <input
        type="text"
        placeholder="Enter post data here"
        value={newPosts.body}
        onChange={(e) => setNewPosts({ ...newPosts, body: e.target.value })}
      />
      <button onClick={handleCreate}>Add</button>
      {error && <p role="alert">{error}</p>}
      <h1>Posts</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <strong>{post.title}</strong>
            <p>{post.body}</p>
            <button onClick={() => handleUpdate(post.id, post.title)}>
              Edit Title
            </button>
            <button onClick={() => handleDelete(post.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
