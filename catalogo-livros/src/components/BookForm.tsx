import { useState } from "react";
import type { FormEvent, ChangeEvent } from "react";
import type { Book, BookStatus, NewBook } from "../types/book";
import { API_URL } from "../services/api";

interface BookFormProps {
    onAddBook: (createdBook: Book) => void;
}

export function BookForm({ onAddBook }: BookFormProps) {
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [status, setStatus] = useState<BookStatus>('Não lido');

    const handleStatusChange = (event: ChangeEvent<HTMLSelectElement>) => {
        setStatus(event.target.value as BookStatus);
    };

    const handleTitleChange = (event: ChangeEvent<HTMLInputElement>) => {
        setTitle(event.target.value);
    };

    const handleAuthorChange = (event: ChangeEvent<HTMLInputElement>) => {
        setAuthor(event.target.value);
    }

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!title.trim() || !author.trim()) return;
        if (!API_URL) return;

        const newBook: NewBook = { title, author, status };

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newBook)
            })

            if (!response.ok) {
                throw new Error('Erro ao cadastrar livro');
            }

            const savedBook: Book = await response.json();

            onAddBook(savedBook);
            setTitle('');
            setAuthor('');
            setStatus('Não lido');

        } catch (error) {
            console.error('Erro ao cadastrar livro:', error);
        }

    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Título" value={title} onChange={handleTitleChange} required />
            <input type="text" placeholder="Autor" value={author} onChange={handleAuthorChange} required />
            <select value={status} onChange={handleStatusChange}>
                <option value="Não lido">Não lido</option>
                <option value="Lido">Lido</option>
            </select>
            <button type="submit">Adicionar</button>
        </form>
    )
}

