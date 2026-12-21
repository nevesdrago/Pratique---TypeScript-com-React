import type { Book } from "../types/book";
import { useEffect } from "react";
import { BookItem } from "./BookItem";
import { API_URL } from "../services/api";

interface BookListProps {
    books: Book[];
    onLoadBooks: (books: Book[]) => void;
    onDeleteBook: (id: string) => void;
    onUpdateBook: (updatedBook: Book) => void;
}

export function BookList({ books, onLoadBooks, onDeleteBook, onUpdateBook }: BookListProps) {
    useEffect(() => {
        const fetchBooks = async () => {
            if (!API_URL) return;

            try {
                const response = await fetch(API_URL);

                if (!response.ok) {
                    throw new Error('Erro ao buscar livro');
                }

                const data: Book[] = await response.json();

                onLoadBooks(data);

            } catch (error) {
                console.error('Erro ao buscar livros:', error);
            }
        };

        fetchBooks();
    }, [onLoadBooks]);

    if (books.length === 0) {
       return <p>Nenhum livro cadastrado.</p>
    }

    return (
        <ul>
            {books.map((book) =>(
                <BookItem key={book.id} book={book} onDelete={onDeleteBook} onUpdate={onUpdateBook}/>
            ))}
        </ul>
    )
        
}