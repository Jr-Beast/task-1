# CRUD Operations in JavaScript using Local Storage

A simple student records app built with HTML, CSS and plain JavaScript. It performs all four CRUD operations and saves data in the browser's local storage, so records stay after the page is refreshed or the browser is closed.

## Features

- **Create** – add a student with name, email, age and course
- **Read** – view all saved students in a table
- **Update** – edit any record and save the changes
- **Delete** – remove a record (with a confirmation prompt)
- Data persists using `localStorage`
- Responsive layout with light and dark mode

## Project structure

```
crud-project/
├── index.html   # Page layout: form and table
├── style.css    # Styling
├── script.js    # CRUD logic and local storage
└── README.md    # Project documentation
```

## How to run

1. Download or clone the project folder.
2. Keep all files in the same folder.
3. Open `index.html` in any modern browser (Chrome, Edge, Firefox).

No installation or server is needed.

## How it works

| Operation | Function | What it does |
|-----------|----------|--------------|
| Create | form `submit` handler | Pushes a new student object into the array and saves it |
| Read | `getStudents()` / `showStudents()` | Loads the array from local storage and builds the table |
| Update | `editStudent()` + `submit` handler | Fills the form with a record, then replaces it in the array |
| Delete | `deleteStudent()` | Removes a record with `splice()` and saves the array |

Data is stored under the key `students` as a JSON string:

```js
localStorage.setItem("students", JSON.stringify(students)); // save
JSON.parse(localStorage.getItem("students"));               // load
```

## Viewing the stored data

Open the browser's developer tools (F12), go to **Application → Local Storage**, and select the page to see the `students` key.

## Technologies used

- HTML5
- CSS3
- JavaScript (ES6)
- Web Storage API (`localStorage`)

## Reference

Based on the tutorial "Creating a CRUD Operations in JavaScript using Local Storage" by Code With Yousaf on YouTube.
