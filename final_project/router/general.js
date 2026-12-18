const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req,res) => {
    const username = req.body.username;
    const password = req.body.password;

    // Check if both username and password are provided
    if (username && password) {
        // Check if the user does not already exist
        if (!isValid(username)) {
            // Add the new user to the users array
            users.push({"username": username, "password": password});
            return res.status(201).json({message: "User successfully registered. Now you can login\n"});
        } else {
            return res.status(409).json({message: "User already exists!"});
        }
    }
    // Return error if username or password is missing
    return res.status(400).json({message: "Bad request format."});
});

// Get the book list available in the shop
public_users.get('/',function (req, res) {
    let myPromise = new Promise((resolve, reject) => {
        resolve(JSON.stringify(books,null,4)+"\n")
    })

    myPromise.then((successMessage) => {
        return res.send(successMessage);
    })
    .catch( (error) => {
        return res.status(error.status || 500).json({message: error.message})
    })
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn',function (req, res) {

    let myPromise = new Promise((resolve, reject) => {
        const targetBook = books[req.params.isbn];
        if( targetBook ) {
            return resolve(JSON.stringify(targetBook,null,4)+"\n");
        }

        const error = new Error("Book not found.");
        error.status = 404;
        return reject(error);
    })

    myPromise.then((successMessage) => {
        return res.send(successMessage);
    })
    .catch( (error) => {
        return res.status(error.status || 500).json({message: error.message})
    })
});
  
// Get book details based on author
public_users.get('/author/:author',function (req, res) {
    let myPromise = new Promise((resolve, reject) => {
        const filteredBooks = Object.fromEntries(Object.entries(books).filter(([isbn, book]) => book.author === req.params.author));
        
        if( Object.keys(filteredBooks).length !== 0)
            return resolve(JSON.stringify(filteredBooks,null,4)+"\n");

        const error = new Error("Book not found.");
        error.status = 404;
        return reject(error);
    })

    myPromise.then((successMessage) => {
        return res.send(successMessage);
    })
    .catch( (error) => {
        return res.status(error.status || 500).json({message: error.message})
    })
});

// Get all books based on title
public_users.get('/title/:title',function (req, res) {
    let myPromise = new Promise((resolve, reject) => {
        const filteredBooks = Object.fromEntries(Object.entries(books).filter(([isbn, book]) => book.title === req.params.title));
        
        if( Object.keys(filteredBooks).length !== 0)
            return resolve(JSON.stringify(filteredBooks,null,4)+"\n");

        const error = new Error("Book not found.");
        error.status = 404;
        return reject(error);
    })

    myPromise.then((successMessage) => {
        return res.send(successMessage);
    })
    .catch( (error) => {
        return res.status(error.status || 500).json({message: error.message})
    })
});

//  Get book review
public_users.get('/review/:isbn',function (req, res) {
    const targetBook = books[req.params.isbn];
    if( targetBook ) {
        return res.send(JSON.stringify(targetBook.reviews,null,4)+"\n");
    }

    return res.status(404).json({ message: "Book not found." });
});

module.exports.general = public_users;
