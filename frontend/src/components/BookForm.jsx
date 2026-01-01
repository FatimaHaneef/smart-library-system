import { useState } from "react";

function BookForm({ onAdd }) {
  const [form, setForm] = useState({
    title: "",
    author: "",
    isbn: "",
    year: ""
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    onAdd(form);
    setForm({ title: "", author: "", isbn: "", year: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <h2>Add Book</h2>
      <input name="title" placeholder="Book Title" onChange={handleChange} value={form.title} required />
      <input name="author" placeholder="Author Name" onChange={handleChange} value={form.author} required />
      <input name="isbn" placeholder="ISBN Number" onChange={handleChange} value={form.isbn} />
      <input name="year" placeholder="Publication Year" onChange={handleChange} value={form.year} />
      <button>Add Book</button>
    </form>
  );
}

export default BookForm;
