# 📘 Web Development Fundamentals – Assignment Summary

## 📌 Introduction

This README summarizes key concepts from four learning resources focused on **React fundamentals**, **React Hooks**, and **JavaScript HTML DOM manipulation**. The purpose of this assignment is to demonstrate understanding of modern front‑end development concepts and how JavaScript and React work together to build interactive web applications.

---

## 1️⃣ Complete Intro to React (jsComplete)

### Overview

React is a JavaScript library used for building dynamic and interactive user interfaces. It allows developers to describe how the UI should look based on data, and React efficiently updates the page when that data changes.

### Key Concepts

* **Virtual DOM**: React uses a virtual representation of the DOM to efficiently update only the parts of the UI that change.
* **React Elements**: Created using `React.createElement()` and rendered to the browser using `ReactDOM.render()`.
* **Components**: Reusable building blocks of a React application.

  * Function components (modern standard)
  * Class components (older approach)
* **JSX**: A syntax extension that looks like HTML but compiles into JavaScript.
* **Props**: Inputs passed to components to control behavior and content.
* **State**: Internal data that controls component behavior and UI updates.
* **Hooks**: Functions like `useState` and `useEffect` that add React features to function components.
* **Event Handling**: React responds to user actions such as clicks and form submissions.

### Summary

This guide introduces React fundamentals and prepares beginners to build reusable, interactive user interfaces using modern React practices.

---

## 2️⃣ React Hooks Cheat Sheet (freeCodeCamp)

### Overview

React Hooks allow function components to use state, lifecycle features, and shared logic without class components.

### Main Hooks Covered

* **useState** – Manages local component state.
* **useEffect** – Handles side effects such as API calls and DOM updates.
* **useRef** – References DOM elements or persistent values across renders.
* **useCallback** – Optimizes performance by memoizing functions.
* **useMemo** – Prevents expensive recalculations by memoizing values.
* **useContext** – Shares data across components without prop drilling.
* **useReducer** – Manages complex state logic using reducers.

### Summary

This cheat sheet serves as a quick reference for the most commonly used React Hooks in modern development.

---

## 3️⃣ JavaScript HTML DOM – Document Object (W3Schools)

### Overview

The Document Object Model (DOM) represents an HTML page as objects that JavaScript can access and manipulate.

### Key Concepts

* The **document object** represents the entire web page.
* It provides methods and properties to access HTML elements.
* JavaScript can change page content, structure, and styles dynamically.

### Summary

Understanding the document object is essential for manipulating web pages and creating dynamic behavior with JavaScript.

---

## 4️⃣ JavaScript HTML DOM – Elements (W3Schools)

### Overview

This section explains how to locate and access specific HTML elements within the DOM.

### Common DOM Methods

* `getElementById()` – Selects an element by ID.
* `getElementsByTagName()` – Selects elements by tag name.
* `getElementsByClassName()` – Selects elements by class name.
* `querySelector()` / `querySelectorAll()` – Selects elements using CSS selectors.
* HTML collections such as `document.forms` and `document.links`.

### Summary

Selecting DOM elements is a foundational step before modifying content or handling user interactions with JavaScript.

---

## 🧠 Overall Conclusion

These resources collectively provide a strong foundation in front‑end web development. React focuses on building reusable UI components and managing state efficiently, while the JavaScript DOM explains how web pages are structured and manipulated. Together, they enable developers to build modern, interactive web applications.

---

## 📚 References

* jsComplete – Complete Intro to React
* freeCodeCamp – React Hooks Cheat Sheet
* W3Schools – JavaScript HTML DOM Documentation
