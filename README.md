# Full-Stack Mastery 2026 | Zero to Hero Roadmap

A comprehensive, interactive roadmap designed to guide you from zero to mastery in Full-Stack Development. This structured curriculum covers everything from Internet fundamentals to building production-grade AI systems.

## 🌐 Live Demo

[**View the Live Project Here**](https://biraj2004.github.io/fullstack-syllabus-2026/)

## ✨ Features

-   **Interactive Roadmap**: Track your progress topic-by-topic with persistent checkboxes.
-   **Local Storage**: Your progress is automatically saved to your browser. Refreshing the page won't lose your data.
-   **Smart Resume Tracking**: A **pulsing green dot** 🟢 automatically marks the last module you worked on, helping you pick up exactly where you left off.
-   **Completion Badges**: Earn a **Completed** badge ✅ when you finish all topics in a module.
-   **Detailed Curriculum**: Over 300+ topics broken down into modules (Frontend, Backend, DevOps, AI) and detailed subsections.
-   **Clean & Responsive UI**: A modern, dark-themed interface that works perfectly on desktop and mobile devices.
-   **No Server Required**: Designed to run entirely in the browser using static files.

## 🚀 How to Use

1.  **Clone or Download** this repository.
2.  **Open `index.html`** directly in your web browser (Chrome, Edge, Firefox, etc.).
3.  **Start Learning**:
    -   Click on a Module (e.g., "Fundamentals") to expand it.
    -   Click on a Subsection (e.g., "Intro to Networks") to reveal specific topics.
    -   Check the boxes as you master each concept.

### Why no local server?
This project uses a `syllabus.js` file to load data into the global scope. This clever architectural choice allows the app to function perfectly via the `file://` protocol, bypassing the CORS restrictions you would typically face when loading a `.json` file locally.

## 📂 Project Structure

-   `index.html`: The semantic structure of the application.
-   `style.css`: Contains all styling, animations, and responsive layouts.
-   `script.js`: Handles all logic (rendering, event delegation, local storage, progress calculations).
-   `syllabus.js`: Contains the structured syllabus data in a raw JavaScript object.

## 🛠️ Tech Stack

-   **HTML5**: Semantic elements and accessibility attributes (`aria-expanded`).
-   **CSS3**: Modern variable-based theming, Flexbox/Grid layouts, and hardware-accelerated animations.
-   **Vanilla JavaScript (ES6+)**:
    -   **Event Delegation**: Efficiently handles thousands of interactive elements with minimal memory footprint.
    -   **LocalStorage API**: For robust client-side persistence.

## 👨‍💻 Credits

Developed and maintained by **[Biraj2004](https://github.com/Biraj2004)**.

---
*Happy Learning!*

