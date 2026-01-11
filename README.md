# Redux Toolkit Todo App

This is my first project learning **Redux Toolkit** with React! 🚀

I built this simple Todo List application to understand the core concepts of Redux state management, including:
- Creating a Redux Store
- Creating Slices (Reducers & Actions)
- Using `useSelector` to read data from the store
- Using `useDispatch` to send actions to the store

## Features

- **Add Todo**: Create new tasks.
- **Delete Todo**: Remove tasks from the list.
- **Mark as Done**: Toggle the completion status of a task (strikethrough effect).

## Tech Stack

- React
- Redux Toolkit (RTK)
- Vite

## Project Structure

- `src/app/store.js`: Configures the Redux store.
- `src/features/todo/todoSlice.js`: Contains the initial state and reducers (`addTodo`, `deleteTodo`, `markAsDone`).
- `src/components/Todo.jsx`: Displays the list of todos and handles delete/mark-done actions.
- `src/components/AddForm.jsx`: Form component to add new todos.

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

---
*Created while learning Redux Toolkit.*
