<div align="center">
 
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0b1020,50:1e1b4b,100:4f46e5&height=220&section=header&text=Orbit%20Explorer&fontSize=56&fontColor=ffffff&desc=Beyond%20the%20stars.%20Into%20the%20unknown.&descSize=18&descAlignY=62" alt="Orbit Explorer: Beyond the stars. Into the unknown." width="100%" />
 
# 🚀 Orbit Explorer
 
**Space news, scientific discoveries and upcoming rocket launches, all in one place.**
 
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Vitest](https://img.shields.io/badge/Vitest-20_tests-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)](https://vitest.dev/)
[![ESLint](https://img.shields.io/badge/ESLint-10-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)](https://eslint.org/)
 
[Features](#-features) • [Architecture](#-architecture--data-flow) • [Quick Start](#%EF%B8%8F-installation--setup) • [Testing](#-testing) • [Roadmap](#-roadmap--future-improvements)
 
</div>
 
---
 
## 📌 Table of Contents
 
- [About the Project](#-about-the-project)
- [Features](#-features)
- [Tech Stack](#%EF%B8%8F-tech-stack)
- [APIs Used](#-apis-used)
- [Architecture & Data Flow](#-architecture--data-flow)
- [Project Structure](#-project-structure)
- [Pages & Components](#-pages--components)
- [State Management & Persistence](#%EF%B8%8F-state-management--persistence)
- [Responsive Design & Accessibility](#-responsive-design--accessibility)
- [Installation & Setup](#%EF%B8%8F-installation--setup)
- [Testing](#-testing)
- [TypeScript Concepts Practiced](#-typescript-concepts-practiced)
- [React Concepts Practiced](#%EF%B8%8F-react-concepts-practiced)
- [Learning Objectives](#-learning-objectives)
- [Roadmap & Future Improvements](#-roadmap--future-improvements)
- [Developer](#-developer)
 
---
 
## 📖 About the Project
 
**Orbit Explorer** is a responsive space-discovery web application built with **React, TypeScript and Vite**. It brings together space-related news, scientific discoveries and upcoming rocket launches in one interactive platform.
 
> **In simple words:** it's a website where you can read the latest space news, save the stories you like, and see which rockets are launching next.
 
The application integrates external APIs to fetch real-world space information. Users can explore articles, search and filter content, save interesting stories, discover upcoming launches and view detailed mission information.
 
The project was developed as a practical learning experience to understand TypeScript concepts while building a modern, scalable and portfolio-ready React application. It is my **first TypeScript application project**.
 
### ✨ Application Highlights
 
- Multiple space-related information sources in a single application.
- Discover news, browse content categories, save articles, search upcoming launches and explore mission details through an interactive interface.
- An emphasis on reusable components, maintainable code organization, responsive design, type safety and practical testing.
 
---
 
## 🌌 Features
 
### 📰 Space News & Article Discovery
 
- Fetches real-world space news from the Spaceflight News API.
- Displays articles, blogs and reports.
- Presents content through reusable, responsive card components, with a featured story on top.
- Shows article images, publishers, publication dates, titles and summaries.
- Provides detailed article views with estimated reading time and a link to the original story.
- Includes loading, error (with retry) and empty states.
 
### 🔍 Search, Filter & Sort
 
- Search articles by keywords.
- Filter by category: **All**, **Articles**, **Blogs** or **Reports** (*All* currently shows the articles feed).
- Filter by publisher.
- Sort by latest or oldest publication date.
- Debounced search (450 ms) to reduce unnecessary API requests.
- Page-by-page data loading (9 items per page) built into the `useArticles` hook. On-screen page buttons for articles are on the roadmap.
 
### 🔖 Saved Articles
 
- Save interesting articles for later reading.
- Remove individual saved articles.
- Clear all saved articles.
- Toggle-based saving prevents duplicate entries.
- Saved articles persist in browser Local Storage.
- Saved content is still there after refreshing the application.
 
### 🚀 Upcoming Space Launches
 
- Fetches upcoming rocket launches from the Launch Library 2 API.
- Displays launches through dedicated launch cards.
- Search upcoming launches (debounced, 600 ms).
- Browse results with pagination (6 per page).
- Shows rocket, launch provider, launch location and mission information.
- Detailed launch and mission view.
- Shows launch status and scheduled launch date.
- Gives a clear message when the API rate limit is reached.
 
### 📱 Responsive User Interface
 
- Modern space-inspired dark theme.
- Layouts for desktop, tablet and mobile.
- Mobile-friendly navigation menu.
- Consistent spacing, typography and reusable styling.
- Interactive buttons, hover effects and subtle animations.
- Accessible interface elements and semantic HTML.
 
### 🧪 Component & Hook Testing
 
- **Vitest** as the testing framework.
- **React Testing Library** for components and hooks.
- **jest-dom** matchers for DOM assertions.
- **user-event** to simulate user interactions.
- Covers rendering, interactions, loading states, error states and saved-article functionality.
 
<!--
## 📸 Screenshots
Add images to docs/screenshots/, then remove these comment markers.
 
| Home | Article Details |
|---|---|
| ![Home](docs/screenshots/home.png) | ![Article](docs/screenshots/article.png) |
 
| Upcoming Launches | Mobile View |
|---|---|
| ![Launches](docs/screenshots/launches.png) | ![Mobile](docs/screenshots/mobile.png) |
-->
 
---
 
## 🛠️ Tech Stack
 
| Technology | Purpose |
|---|---|
| React | Component-based UI development |
| TypeScript | Static typing and type safety |
| Vite | Development server and build tooling |
| CSS3 | Responsive styling and animations |
| Lucide React | Icon library |
| Spaceflight News API | Space news, articles, blogs and reports |
| Launch Library 2 API | Upcoming rocket launch information |
| Local Storage | Persistent saved articles |
| Vitest | Unit and component testing |
| React Testing Library | Testing React components and hooks |
| jest-dom | DOM-specific testing matchers |
| user-event | Simulating user interactions |
| jsdom | Browser-like testing environment |
| ESLint | Code quality checks |
 
---
 
## 🌐 APIs Used
 
### 1. Spaceflight News API
 
Retrieves space-related articles, blogs and reports.
 
- **Base URL:** `https://api.spaceflightnewsapi.net/v4`
- **Documentation:** https://api.spaceflightnewsapi.net/v4/docs/
 
| Endpoint | Description |
|---|---|
| `/articles/` | Fetch space-related articles |
| `/blogs/` | Fetch space-related blogs |
| `/reports/` | Fetch space-related reports |
 
### 2. Launch Library 2 API
 
Retrieves upcoming rocket launches and mission information.
 
- **Base URL:** `https://ll.thespacedevs.com/2.3.0`
- **Documentation:** https://ll.thespacedevs.com/docs/
 
| Endpoint | Description |
|---|---|
| `/launches/upcoming/` | Fetch upcoming space launches |
 
> [!NOTE]
> Both APIs are external services. Their availability, response formats, rate limits and returned data may change independently of this application.
 
---
 
## 🧭 Architecture & Data Flow
 
```mermaid
flowchart LR
    U([👤 User]) --> C[React Components]
    C --> H[Custom Hooks]
    H --> S[API Services]
    S --> A[(Spaceflight News API)]
    S --> L[(Launch Library 2 API)]
    H <--> LS[(Local Storage)]
```
 
1. **Components** show the interface and capture user actions.
2. **Hooks** manage loading, errors, pagination and saved items.
3. **Services** build request URLs, call the APIs and check the response shape.
4. Outdated requests are cancelled with `AbortController`, and duplicate stories are removed before display.
 
---
 
## 📂 Project Structure
 
The project follows a modular, reusable folder structure.
 
<details>
<summary><b>Click to expand the folder tree</b></summary>
 
```text
Orbit-Explorer/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── comman/              # Shared layout
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── home/
│   │   │   ├── Hero.tsx
│   │   │   └── DiscoverySection.tsx
│   │   ├── articles/
│   │   │   ├── ArticleCard.tsx
│   │   │   ├── ArticleGrid.tsx
│   │   │   ├── ArticleControls.tsx
│   │   │   ├── ArticleDetails.tsx
│   │   │   ├── CategoryTabs.tsx
│   │   │   ├── CategoryTabs.test.tsx
│   │   │   ├── FeaturedArticle.tsx
│   │   │   └── SavedArticles.tsx
│   │   └── launches/
│   │       ├── LaunchCard.tsx
│   │       ├── LaunchCard.test.tsx
│   │       ├── LaunchGrid.tsx
│   │       ├── LaunchGrid.test.tsx
│   │       ├── LaunchExplorer.tsx
│   │       └── LaunchDetails.tsx
│   ├── hooks/
│   │   ├── useArticles.ts
│   │   ├── useLaunches.ts
│   │   ├── useSavedArticles.ts
│   │   └── useSavedArticles.test.tsx
│   ├── pages/
│   │   └── Home.tsx
│   ├── services/
│   │   ├── articleService.ts
│   │   └── launchService.ts
│   ├── tests/
│   │   ├── setup.ts
│   │   └── testData.ts
│   ├── types/
│   │   ├── article.types.ts
│   │   ├── api.types.ts
│   │   └── launch.types.ts
│   ├── styles/
│   │   └── global.css
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── eslint.config.js
└── README.md
```
 
</details>
 
---
 
## 📄 Pages & Components
 
| File | What it does |
|---|---|
| `Home.tsx` | Main page. Holds filters and switches between the home and detail views |
| `Navbar.tsx` / `Footer.tsx` | Navigation (with mobile menu) and page footer |
| `Hero.tsx` / `DiscoverySection.tsx` | Introduction and discovery highlights |
| `CategoryTabs.tsx` / `ArticleControls.tsx` | Category, search, publisher and sort controls |
| `FeaturedArticle.tsx` / `ArticleGrid.tsx` / `ArticleCard.tsx` | Article listing |
| `ArticleDetails.tsx` | Full view of one article |
| `SavedArticles.tsx` | Your reading list |
| `LaunchExplorer.tsx` / `LaunchGrid.tsx` / `LaunchCard.tsx` | Launch search, listing and pagination |
| `LaunchDetails.tsx` | Full view of one mission |
 
---
 
## 🗂️ State Management & Persistence
 
The app uses React's built-in state, with no external state library.
 
| Hook | Responsibility |
|---|---|
| `useArticles` | Fetching, filtering, sorting, pagination state and retry |
| `useLaunches` | Fetching, searching, pagination and retry |
| `useSavedArticles` | Save, remove, clear and sync with Local Storage |
 
Saved articles are stored under the key `orbit-explorer-saved-articles`. Stored data is validated when it is read, so damaged entries don't break the app.
 
---
 
## 📱 Responsive Design & Accessibility
 
- CSS media queries adapt the layout to desktop, tablet and mobile screens.
- A collapsible menu replaces the navigation bar on small screens.
- Semantic HTML, ARIA labels and state attributes support assistive technology.
 
---
 
## ⚙️ Installation & Setup
 
**Prerequisites:** [Node.js](https://nodejs.org/) 22.13+ or 24+, and npm.
 
```bash
# 1. Clone the repository
git clone https://github.com/Yashtagad12/Orbit-Explorer.git
 
# 2. Navigate to the project directory
cd Orbit-Explorer
 
# 3. Install dependencies
npm install
 
# 4. Start the development server
npm run dev
```
 
Open the local URL shown in your terminal, usually `http://localhost:5173`.
 
### 📜 Available Scripts
 
| Command | Action |
|---|---|
| `npm run dev` | Start the development server |
| `npm test` | Run tests in watch mode |
| `npm run test:run` | Run tests once |
| `npm run test:coverage` | Run tests with coverage |
| `npm run lint` | Run ESLint |
| `npm run build` | Type-check and create a production build |
| `npm run preview` | Preview the production build |
 
---
 
## 🧪 Testing
 
Orbit Explorer uses **Vitest and React Testing Library** to verify component behavior and application functionality: **20 tests across 4 test files**.
 
| Test file | Tests | What is verified |
|---|:---:|---|
| `useSavedArticles.test.tsx` | 7 | Hook behavior: adding, removing, duplicate prevention, clearing and Local Storage persistence |
| `LaunchGrid.test.tsx` | 5 | Loading, error, retry, empty and success states |
| `LaunchCard.test.tsx` | 5 | Card content and user interactions |
| `CategoryTabs.test.tsx` | 3 | Category tab rendering and selection |
 
---
 
## 🧠 TypeScript Concepts Practiced
 
One of the primary objectives was to gain practical experience with TypeScript in a React application.
 
| TypeScript Concept | Application |
|---|---|
| Interfaces | Defining article, launch and API response structures |
| Type Aliases | Defining categories and sorting options |
| Union Types | Restricting accepted category and sort values |
| Generics | Creating reusable API response types |
| Optional Properties | Handling potentially unavailable API information |
| Nullable Types | Handling null values returned by external APIs |
| Type Imports | Separating type definitions from runtime imports |
| Typed Props | Defining component properties |
| Typed State | Managing React state with TypeScript |
| Typed Functions | Defining function parameters and return types |
| Async/Await | Handling asynchronous API requests |
| Type Assertions | Working with validated API response data |
| Custom Hooks | Encapsulating reusable application logic |
 
---
 
## ⚛️ React Concepts Practiced
 
- Functional components
- Component composition and reusability
- Props and state management
- Hooks: `useState`, `useEffect`, `useMemo` and `useCallback`
- Custom hooks
- Conditional rendering
- Controlled form inputs
- API integration using Fetch
- `AbortController` for cancelling outdated requests
- Debounced search
- Pagination
- Local Storage integration
- Loading, error and empty states
- Component-level testing
 
---
 
## 🎯 Learning Objectives
 
This project was developed to strengthen practical knowledge of:
 
1. Building React applications using TypeScript.
2. Understanding TypeScript interfaces, types and generics.
3. Integrating multiple external REST APIs.
4. Managing asynchronous data and API responses.
5. Creating reusable components and custom hooks.
6. Implementing search, filtering, sorting and pagination.
7. Persisting application data using Local Storage.
8. Handling API errors and optional response values.
9. Writing component and hook tests using RTL and Vitest.
10. Organizing a React application using a scalable folder structure.
 
---
 
## 🔮 Roadmap & Future Improvements
 
- [ ] Pagination buttons for articles
- [ ] Live update of the saved count in the navigation bar
- [ ] Combine articles, blogs and reports in the *All* tab
- [ ] User authentication and cloud-based saved articles
- [ ] Advanced launch filters by country, provider and status
- [ ] Dedicated space mission pages
- [ ] More detailed rocket and spacecraft information
- [ ] Improved accessibility and keyboard navigation
- [ ] Additional automated integration tests
- [ ] Enhanced API caching and offline support
 
---
 
## 🙌 Acknowledgements
 
- [Spaceflight News API](https://api.spaceflightnewsapi.net/v4/docs/) for space news
- [The Space Devs](https://ll.thespacedevs.com/docs/) for launch data
- [Lucide](https://lucide.dev/) for icons
 
---
 
## 👨‍💻 Developer
 
**Yash Tagad** · [GitHub @Yashtagad12](https://github.com/Yashtagad12)
 
**Orbit Explorer** is a personal React + TypeScript learning project created to explore modern frontend development practices through a real-world space discovery application. Feel free to reach out for collaboration or feedback!
 
**Built with curiosity, TypeScript and a passion for space exploration.**
 
---
 
<div align="center">
 
### ⭐ Support
 
If you find this project interesting or useful, consider giving the repository a ⭐ on GitHub!
 
**Explore the universe. One discovery at a time.** 🚀
 
</div>
 