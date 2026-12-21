
export type BookStatus = 'Lido' | 'Não lido';

export interface Book {
    id: string;
    title: string;
    author: string;
    status: BookStatus; 
}

export type NewBook = Omit<Book, 'id'>;