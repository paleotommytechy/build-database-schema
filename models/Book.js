const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      minlength: 3,
      maxlength: 100,
    },

    author: {
      type: String,
      required: true,
      minlength: 3,
    },

    genre: {
      type: String,
      enum: [
        "Technology",
        "Education",
        "Science",
        "Fiction",
        "Business",
      ],
      required: true,
    },

    price: {
      type: Number,
      min: 0,
      required: true,
    },

    publishedYear: {
      type: Number,
      min: 1900,
      max: new Date().getFullYear(),
    },

    available: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Book", bookSchema);