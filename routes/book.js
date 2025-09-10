import express from "express";
import Book from "../models/book.js";

const router = express.Router();

// GET all books
router.get("/books", async (req, res) => {
    try {
        const books = await Book.findAll();
        res.json(books);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
});

// GET book by ISBN
router.get("/books/:isbn", async (req, res) => {
    try {
        const { isbn } = req.params;
        const book = await Book.findOne({ where: { ISBN: isbn } });
        if (!book) return res.status(404).json({ message: "Book not found" });
        res.json(book);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
});

// GET books by author
router.get("/books/author/:author", async (req, res) => {
    try {
        const { author } = req.params;
        const books = await Book.findAll({ where: { author } });
        if (books.length === 0) return res.status(404).json({ message: "No books found for this author" });
        res.json(books);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
});

// GET books by title
router.get("/books/title/:title", async (req, res) => {
    try {
        const { title } = req.params;
        const books = await Book.findAll({ where: { title } });
        if (books.length === 0) return res.status(404).json({ message: "No books found with this title" });
        res.json(books);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
});

export default router;
