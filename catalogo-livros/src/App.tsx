import { useState, useCallback } from "react";
import type { Book } from "./types/book";
import { BookForm } from "./components/BookForm";
import { BookList } from "./components/BookList";

export default function App() {
  const [books, setBooks] = useState<Book[]>([]);

  const handleLoadBooks = useCallback((loadedBooks: Book[]) => {
    setBooks(loadedBooks);
  }, []);

  const handleAddBook = (createdBook: Book) => {
    setBooks((prevBooks) => [...prevBooks, createdBook]);
  };

  const handleDeleteBook = (id: string) => {
    setBooks((prevBooks) => prevBooks.filter((book) => book.id !== id));
  };

  const handleUpdateBook = (updatedBook : Book) => {
    setBooks((prevBooks) =>
      prevBooks.map((book) => 
        book.id === updatedBook.id ? updatedBook : book
      )
    );
  }

  return (
    <main>
      <h1>Catálogo de Livros</h1>

      <BookForm onAddBook={handleAddBook} />

      <BookList books={books} onDeleteBook={handleDeleteBook} onLoadBooks={handleLoadBooks} onUpdateBook={handleUpdateBook} />
    </main>
  );
}

