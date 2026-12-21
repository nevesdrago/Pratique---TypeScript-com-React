import type { Book, BookStatus, NewBook } from '../types/book';
import { API_URL } from '../services/api';


interface BookItemProps {
    book: Book;
    onDelete: (id: string) => void;
    onUpdate: (updatedBook: Book) => void;
}

export function BookItem({ book, onDelete, onUpdate }: BookItemProps) {
    const handleDelete = async () => {
        try {
            const response = await fetch(`${API_URL}/${book.id}`, {
                method: 'DELETE',
            });

            if (!response.ok) {
                throw new Error('Erro ao excluir livro');
            }
            onDelete(book.id);
        }

        catch (error) {
            console.error('Erro ao remover livro:', error);
        }

    }

    const handleToggleStatus = async () => {
        const newStatus: BookStatus =
            book.status === 'Lido' ? 'Não lido' : 'Lido';


        const updatedData: NewBook = {
            title: book.title,
            author: book.author,
            status: newStatus,
        };

        try {
            const response = await fetch(`${API_URL}/${book.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedData),
            });

            if (!response.ok) {
                throw new Error('Erro ao atualizar status do livro');
            }

            const updatedBook: Book = await response.json();
            onUpdate(updatedBook);

        } catch (error) {
            console.error('Erro ao atualizar o status:', error);
        }
    };

    return (
        <li>
            <p>{book.title}</p>
            <p>{book.author}</p>
            <p>{book.status}</p>
            <button type="button" onClick={handleDelete}>Remover</button>
            <button type="button" onClick={handleToggleStatus}>
                {book.status === 'Lido' ? 'Marcar como não lido' : 'Marcar como lido'}
            </button>
        </li>
    )


}

