import { Request, Response } from "express";
import { books } from "../data/books";

/* Get all books */
export const getBooks = (req: Request, res: Response) => {
    return res.status(200).json({
        success: true,
        message: "Fetched Data Successfully",
        data: books,
    });
};

/* Get single book */
export const getBookById = (req: Request, res: Response) => {
    const bookID = Number(req.params.id);
    if (!bookID) {
        return res.status(400).json({
            success: false,
            message: "Book ID is required"
        });
    }

    const book = books.find((b) => b.id === bookID);
    if (!book) {
        return res.status(404).json({
            success: false,
            message: "Book Not Found"
        });
    }

    return res.status(200).json({
        success: true,
        message: "Book Found",
        data: book
    });
};

/* Create new book */
export const createBook = (req: Request, res: Response) => {
    const { title, author } = req.body;
    if (!title || !author) {
        return res.status(400).json({
            success: false,
            message: "Title or Author is required"
        });
    }

    const newBook = {
        id: books.length + 1,
        title,
        author
    };
    books.push(newBook);

    return res.status(201).json({
        success: true,
        message: "Successfully created",
        data: newBook
    });
};

/* Update book fully */
export const updateBook = (req: Request, res: Response) => {
    const bookID = Number(req.params.id);
    if (isNaN(bookID)) {
        return res.status(400).json({
            success: false,
            message: "Valid Book ID is required"
        });
    }

    const index = books.findIndex((b) => b.id === bookID);
    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Book not found"
        });
    }

    const { title, author } = req.body;
    if (!title || !author) {
        return res.status(400).json({
            success: false,
            message: "Both title and author are required"
        });
    }

    books[index] = {
        id: books[index].id,
        title, author
    };
    return res.status(200).json({
        success: true,
        message: "Book fully replaced successfully",
        data: books[index]
    });
};

/* Delete book */
export const deleteBook = (req: Request, res: Response) => {
    const bookID = Number(req.params.id);
    if (isNaN(bookID)) {
        return res.status(400).json({
            success: false,
            message: "Book ID is required"
        });
    }

    const index = books.findIndex((b) => b.id === bookID);
    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Book not Found"
        });
    }

    const deletedBook = books.splice(index, 1);
    return res.status(200).json({
        success: true,
        message: "Deleted Successfully",
        data: deletedBook
    });
};
