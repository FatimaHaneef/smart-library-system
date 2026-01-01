import { useEffect, useState } from "react";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";
import "./App.css";

function App() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/books")
      .then(res => res.json())
      .then(data => setBooks(data));
  }, []);

  const addBook = book => {
    fetch("http://localhost:5000/api/books", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(book)
    })
      .then(res => res.json())
      .then(newBook => setBooks([...books, newBook]));
  };

  const deleteBook = id => {
    fetch(`http://localhost:5000/api/books/${id}`, {
      method: "DELETE"
    }).then(() => setBooks(books.filter(b => b._id !== id)));
  };

  return (
    <div className="container">
      <h1> Smart Library</h1>
      <BookForm onAdd={addBook} />
      <BookList books={books} onDelete={deleteBook} />
    </div>
  );
}

export default App;
