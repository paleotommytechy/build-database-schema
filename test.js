require("dotenv").config();

const connectDB = require("./config/db");
const Book = require("./models/Book");

const createBook = async () => {
  await connectDB();

  const book = await Book.create({
    title: "Node.js Fundamentals",
    author: "John Doe",
    genre: "Technology",
    price: 30,
    publishedYear: 2024,
  });

  console.log(book);

  process.exit();
};

createBook();