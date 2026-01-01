function BookList({ books, onDelete }) {
  return (
    <div className="list">
      {books.map(book => (
        <div className="card" key={book._id}>
          <h3>{book.title}</h3>
          <p>{book.author}</p>
          <p>{book.isbn}</p>
          <p>{book.year}</p>
          <button className="delete" onClick={() => onDelete(book._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default BookList;
