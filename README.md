# Bootcamp Directory

A React app that shows bootcamp students as cards, with a live search by name or course.

## Features
- Reusable components: `Header`, `SearchBar`, `StudentCard`, `StudentList`
- Student data passed from the parent to `StudentCard` with props
- `useState` for the student list and the search text
- Live filtering while typing (name or course, not case-sensitive)
- Cards rendered with `map()`
- Responsive design: 1 column on phones, up to 4 on laptops

## Run it
```bash
npm install
npm run dev
```

## Project structure
```
src/
  components/
    Header.jsx
    SearchBar.jsx
    StudentCard.jsx
    StudentList.jsx
  data/students.js
  App.jsx
  main.jsx
  index.css
```
