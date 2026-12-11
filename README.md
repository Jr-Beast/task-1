# Using Async/Await with the Fetch API

A small JavaScript project that shows how to request data from an API using `fetch()` together with `async` and `await`. It loads user data from the free [JSONPlaceholder](https://jsonplaceholder.typicode.com) test API and displays it on the page.

## Features

- **Load all users** – fetches a list of 10 users
- **Load one user** – fetches a single user by ID
- **Test an error** – requests a missing URL to show error handling
- Loading message while waiting for the response
- Buttons are disabled during a request
- Responsive layout with light and dark mode

## Project structure

```
async-fetch-project/
├── index.html   # Page layout and buttons
├── style.css    # Styling
├── script.js    # Async/await and fetch logic
└── README.md    # Project documentation
```

## How to run

1. Extract the zip file.
2. Open `index.html` in a modern browser (Chrome, Edge, Firefox).
3. Make sure you are connected to the internet, since the data comes from an online API.

## Key concepts

**`async` function** – always returns a Promise and lets you use `await` inside it.

**`await`** – pauses the function until a Promise settles, so asynchronous code reads like normal top-to-bottom code.

**`fetch()`** – returns a Promise that resolves to a `Response` object. Calling `response.json()` returns another Promise with the parsed data.

**`response.ok`** – `fetch()` only rejects on network failures. A 404 or 500 still resolves, so the code checks `response.ok` and throws an error itself.

**`try / catch / finally`** – catches errors from `await`, shows them to the user, and always resets the loading state.

## Core code

```js
async function getJSON(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return await response.json();
}

async function loadAllUsers() {
  try {
    const users = await getJSON("https://jsonplaceholder.typicode.com/users");
    console.log(users);
  } catch (error) {
    console.error(error);
  }
}
```

## Async/await vs .then()

The same request written with `.then()` chains:

```js
fetch(url)
  .then((response) => response.json())
  .then((data) => console.log(data))
  .catch((error) => console.error(error));
```

Async/await does the same thing but is easier to read, especially when several requests happen in sequence.

## Technologies used

- HTML5
- CSS3
- JavaScript (ES2017+: async/await)
- Fetch API
- JSONPlaceholder REST API

## Reference

Based on the tutorial "Using Async/Await with the Fetch API - JavaScript Tutorial" by dcode on YouTube.
