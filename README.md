# Personal Library

A modern, responsive personal library management application built with React. Personal Library allows users to organize their book collections, manage reading statuses, assign personal ratings, and track their reading progress through an intuitive interface.

The application was developed as an individual project for the Advanced Web Programming course, demonstrating REST API integration, CRUD operations, React architecture, form validation, responsive design, and automated testing.

![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tests](https://img.shields.io/badge/tests-53%20passed-93B6A4)
![Status](https://img.shields.io/badge/status-deployed-93B6A4)

## Live Demo

- [Open Personal Library](https://personal-library-hlww.onrender.com/)
- [REST API](https://personal-library-production-815214a5.up.railway.app/books)

The application is publicly accessible and uses a hosted REST API
with persistent database storage. No local installation is required
to use the published version.

## Preview

![Personal Library desktop interface](docs/screenshots/library-desktop.png)
![Personal Library desktop interface](<docs/screenshots/library-desktop(1).png>)

The interface combines dark charcoal surfaces, muted lavender accents, serif typography, and subtle ornamental illustrations to create a literary atmosphere while maintaining a professional and accessible design.

## Features

### Book Management

- Create new book records.
- View individual book details.
- Edit existing book information.
- Delete books with confirmation.
- Maintain stable, unique book identifiers.
- Persist changes through a REST API.

### Search and Filtering

- Case-insensitive author search.
- Partial author name matching.
- Dynamic genre filtering.
- Combined search and filtering.
- Live result counts.
- Reset active filters.
- Distinct empty-library and no-results states.

### Reading Progress

- Track books using three reading statuses:
  - Not Started
  - Reading
  - Completed
- View the total number of books.
- Count completed and unfinished books.
- Calculate the collection completion percentage.
- Visualize reading progress through a circular progress indicator.

### Validation and Feedback

- Required field validation.
- Personal ratings restricted to whole numbers from 1 to 5.
- Field-specific validation messages.
- Loading, error, and empty-result states.
- Failed-submission feedback.
- Preservation of form input when saving fails.
- Prevention of duplicate submissions while saving.

## Application Screenshots

### Book Details

![Book details page](docs/screenshots/book-details.png)

### Add Book

![Book creation form](docs/screenshots/add-book.png)

### Reading Summary

![Reading summary dashboard](docs/screenshots/reading-summary.png)

### Mobile Interface

![Responsive mobile library](docs/screenshots/library-mobile.png)

Additional screenshots are available in the [documentation directory](docs/screenshots/).

## Technology Stack

| Technology            | Purpose                                      |
| --------------------- | -------------------------------------------- |
| React                 | Component-based user interface               |
| Vite                  | Development environment and production build |
| JavaScript            | Application logic                            |
| React Router          | Client-side routing and navigation           |
| React Context         | Shared application state                     |
| Fetch API             | HTTP communication                           |
| JSON Server           | Mock REST API and data persistence           |
| CSS                   | Modular styling and responsive layouts       |
| Lucide React          | Interface icons                              |
| Vitest                | Automated test execution                     |
| React Testing Library | Component and integration testing            |
| Git                   | Version control                              |

## Getting Started

### Prerequisites

Ensure that the following tools are installed:

- Node.js compatible with the project's installed dependencies
- npm
- Git

### Installation

### Installation

Clone the repository:

```bash
git clone https://github.com/EddieDevDesign/personal-library.git
cd personal-library
```

Install the required dependencies:

```bash
npm ci
```

### Environment Configuration

Create a `.env` file in the project root using `.env.example` as a reference.

```env
VITE_API_URL=http://localhost:3001
```

This environment variable specifies the backend API address.

### Running the Application

The project requires a frontend development server and a backend API server.

Start the backend in the first terminal:

```bash
npm run server
```

The API will be available at:

```text
http://localhost:3001
```

Start the frontend in a second terminal:

```bash
npm run dev
```

Open the local address displayed by Vite, typically:

```text
http://localhost:5173
```

Both servers must be running for the application to function correctly.

## Available Commands

| Command | Description |
|---|---|
| `npm ci` | Install dependencies using the lockfile |
| `npm install` | Install project dependencies |
| `npm run dev` | Start the frontend development server |
| `npm run server` | Start the local JSON Server backend |
| `npm start` | Start the deployment-compatible backend |
| `npm run build` | Generate the production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run the configured linter |
| `npm test` | Execute all automated tests |
| `npm run test:watch` | Run tests in watch mode |

## Application Pages

| Page            | Route             | Description                               |
| --------------- | ----------------- | ----------------------------------------- |
| My Library      | `/`               | Browse, search, and filter the collection |
| Book Details    | `/books/:id`      | View and manage an individual book        |
| Add Book        | `/books/new`      | Create a new book record                  |
| Edit Book       | `/books/:id/edit` | Modify an existing book                   |
| Reading Summary | `/summary`        | View reading statistics and progress      |
| Not Found       | `*`               | Handle invalid application routes         |

## Project Structure

```text
personal-library/
├── docs/
│   └── screenshots/
├── public/
│   └── favicon.svg
├── server/
│   └── start.mjs
├── src/
│   ├── api/
│   │   └── booksApi.js
│   ├── components/
│   │   ├── BookArtwork.jsx
│   │   ├── BookCard.jsx
│   │   ├── BookForm.jsx
│   │   ├── FeedbackState.jsx
│   │   ├── GenreFilter.jsx
│   │   ├── Navbar.jsx
│   │   ├── SearchBar.jsx
│   │   ├── StarRating.jsx
│   │   ├── StatCard.jsx
│   │   └── StatusBadge.jsx
│   ├── context/
│   │   ├── BooksContext.js
│   │   └── BooksProvider.jsx
│   ├── hooks/
│   │   ├── useBookFilters.js
│   │   └── useBooks.js
│   ├── pages/
│   │   ├── AddBook.jsx
│   │   ├── BookDetails.jsx
│   │   ├── BookList.jsx
│   │   ├── EditBook.jsx
│   │   ├── NotFound.jsx
│   │   └── ReadingSummary.jsx
│   ├── styles/
│   │   ├── components.css
│   │   ├── forms.css
│   │   ├── layout.css
│   │   ├── pages.css
│   │   └── variables.css
│   ├── tests/
│   │   ├── App.test.jsx
│   │   ├── booksApi.test.js
│   │   ├── fixtures.js
│   │   ├── setup.js
│   │   ├── useBookFilters.test.js
│   │   └── validation.test.js
│   ├── utils/
│   │   ├── constants.js
│   │   └── validation.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitattributes
├── .gitignore
├── db.json
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

The project follows a modular architecture that separates presentation, application state, API communication, validation, styling, and testing.

## REST API

The application communicates with a JSON Server backend through a dedicated API service.

The book collection is stored in `db.json`, which acts as the local database.

### API Endpoints

| HTTP Method | Endpoint     | Operation                   |
| ----------- | ------------ | --------------------------- |
| GET         | `/books`     | Retrieve all books          |
| GET         | `/books/:id` | Retrieve an individual book |
| POST        | `/books`     | Create a book               |
| PATCH       | `/books/:id` | Update an existing book     |
| DELETE      | `/books/:id` | Delete a book               |

### Data Model

Each book is represented by the following structure:

```json
{
  "id": "b001",
  "title": "Frankenstein",
  "author": "Mary Shelley",
  "genre": "Gothic Fiction",
  "status": "Completed",
  "rating": 5
}
```

| Field    | Type   | Description                      |
| -------- | ------ | -------------------------------- |
| `id`     | String | Stable, unique record identifier |
| `title`  | String | Book title                       |
| `author` | String | Book author                      |
| `genre`  | String | Literary genre                   |
| `status` | String | Current reading status           |
| `rating` | Number | Personal rating from 1 to 5      |

### Data Persistence

Create, update, and delete operations are performed through HTTP requests rather than exclusively modifying frontend state.

During local development, JSON Server writes successful changes to `db.json`. The application retrieves the stored collection when it initializes, allowing changes to remain available after a page refresh.

The shared React state is updated only after the corresponding API request succeeds.

New book identifiers are generated by JSON Server and remain unchanged during subsequent updates.

The application does not use browser localStorage for book persistence.

#### Production Persistence

The deployed backend uses a Railway persistent volume mounted at `/data`.

The startup script located at `server/start.mjs` manages database initialization:

- If no runtime database exists, the initial sample collection is copied from the repository's `db.json`.
- If a runtime database already exists, the existing records are preserved.
- JSON Server reads and writes records using the persistent database.
- The runtime database is excluded from version control.

This approach separates the initial demonstration dataset from the writable production database and prevents existing records from being overwritten during subsequent deployments.

## Application Architecture

The application separates its responsibilities into several layers:

```text
React Router
    |
Application Pages
    |
Reusable Components and Custom Hooks
    |
Books Context and Provider
    |
API Service
    |
JSON Server
    |
db.json
```

The API service centralizes HTTP requests and response handling.

The Books Provider manages the collection, loading state, error state, and CRUD operations.

Application pages consume shared data through the `useBooks` custom hook, while reusable components handle individual presentation and interaction responsibilities.

## State Management

The application distinguishes between shared state, local state, and derived data.

| Data                  | Management Approach     |
| --------------------- | ----------------------- |
| Book collection       | Shared Context          |
| API loading state     | Shared Context          |
| API loading errors    | Shared Context          |
| Form values           | Local component state   |
| Validation errors     | Local component state   |
| Form submission state | Local component state   |
| Search query          | Local custom hook state |
| Selected genre        | Local custom hook state |
| Available genres      | Derived data            |
| Filtered books        | Derived data            |
| Reading statistics    | Derived data            |

Context is used because multiple application pages require access to the same collection.

Search, filtering, and form state remain local because they do not need to be shared throughout the application.

Derived values are calculated directly from existing data to avoid duplicated or inconsistent state.

### React Hooks

| Hook          | Purpose                                   |
| ------------- | ----------------------------------------- |
| `useState`    | Manage application and component state    |
| `useEffect`   | Retrieve the initial book collection      |
| `useContext`  | Access shared book data and operations    |
| `useParams`   | Retrieve book identifiers from routes     |
| `useNavigate` | Navigate after successful CRUD operations |

### Custom Hooks

**`useBooks`**

Provides reusable access to the Books Context and verifies that the hook is used within its corresponding provider.

**`useBookFilters`**

Encapsulates author search, genre selection, dynamic genre generation, combined filtering, and filter reset functionality.

The application deliberately avoids unnecessary memoization. Filtering and statistical calculations operate on a relatively small collection and do not require additional optimization hooks.

## Form Validation

The same reusable form component is used for book creation and editing.

Validation is implemented separately in `validation.js`, allowing validation rules to be reused and tested independently.

The following rules are enforced by the frontend:

- Book title must not be empty.
- Author must not be empty.
- Genre must not be empty.
- Reading status must match a supported status.
- Rating must be provided.
- Rating must be a whole number between 1 and 5.

Whitespace is removed from the beginning and end of textual input before submission.

Invalid input prevents the API request and displays a message next to the relevant field.

The mock backend does not independently enforce every frontend validation rule.

## Reading Progress Calculation

The completed-book count is calculated directly from the shared collection:

```javascript
const completed = books.filter((book) => book.status === "Completed").length;
```

The completion percentage is calculated as follows:

```javascript
const completionRate =
  books.length === 0 ? 0 : Math.round((completed / books.length) * 100);
```

An empty collection produces a completion percentage of zero.

### Acceptance Criterion

The project requires the completed-book count to increase by one when a book changes from Reading to Completed.

Using the original six-book sample collection:

| Statistic         | Before | After |
| ----------------- | -----: | ----: |
| Total books       |      6 |     6 |
| Completed         |      2 |     3 |
| Currently reading |      2 |     1 |
| Not started       |      2 |     2 |
| Completion rate   |    33% |   50% |

The acceptance criterion is verified through both manual testing and an automated application integration test.

## User Interface Design

The visual design combines a modern dark interface with subtle gothic and literary influences.

The design system includes:

- Charcoal backgrounds and surfaces.
- Muted lavender accents.
- Antique gold rating indicators.
- Semantic reading status colors.
- Serif headings and sans-serif interface typography.
- Decorative SVG book artwork.
- Consistent spacing, borders, and transitions.

Decorative artwork is generated locally and assigned a color theme based on each book's genre.

No external book cover service or image-upload functionality is required.

### Styling Architecture

CSS is divided into five dedicated stylesheets:

| Stylesheet       | Responsibility                                     |
| ---------------- | -------------------------------------------------- |
| `variables.css`  | Design tokens, colors, typography, and spacing     |
| `layout.css`     | Navigation, page structure, and responsive grids   |
| `components.css` | Cards, buttons, ratings, and feedback states       |
| `forms.css`      | Form fields, validation, and filtering controls    |
| `pages.css`      | Book details, summary dashboard, and special pages |

## Responsiveness and Accessibility

The application supports desktop, tablet, and mobile layouts through responsive CSS Grid and Flexbox.

Accessibility considerations include:

- Semantic HTML elements.
- Meaningful form labels.
- Keyboard-accessible navigation and controls.
- Visible keyboard focus indicators.
- Field-specific accessible error descriptions.
- Accessible loading and error announcements.
- Text labels accompanying reading status colors.
- Accessible star rating descriptions.
- ARIA attributes for the reading progress indicator.
- Support for reduced-motion preferences.

These measures support accessibility but do not constitute a formal accessibility certification.

## Automated Testing

The application is tested using Vitest and React Testing Library.

Run the complete test suite using:

```bash
npm test
```

### Test Results

All 53 automated tests passed across four test files during local testing.

| Test Suite              |  Tests | Result         |
| ----------------------- | -----: | -------------- |
| Book validation         |     18 | Passed         |
| Custom filtering hook   |     11 | Passed         |
| API service             |      7 | Passed         |
| Application integration |     17 | Passed         |
| **Total**               | **53** | **All passed** |

![Automated test results](docs/screenshots/automated-tests.png)
![Automated test results](<docs/screenshots/automated-tests(1).png>)

### Test Coverage

The automated tests verify:

- Required field validation.
- Valid and invalid rating values.
- Author search and genre filtering.
- Dynamic genre generation.
- Combined filters and filter reset.
- HTTP methods, endpoints, and request bodies.
- Successful CRUD operations.
- Cancelled deletion.
- Loading, error, and empty-result states.
- Failed-submission handling.
- Navigation and invalid routes.
- Reading progress and the mandatory acceptance criterion.

API service tests mock `fetch`, while application integration tests mock the API service.

This allows tests to execute independently of the backend without modifying the actual database.

Actual database persistence is verified separately through manual testing with JSON Server.

## Development Approach

The application was developed incrementally through seven stages:

1. Project initialization and version control.
2. REST API and sample data.
3. Application architecture and routing.
4. CRUD operations and form validation.
5. Search, filtering, and reading statistics.
6. Visual design and responsive accessibility.
7. Automated testing, documentation, and deployment.

Git commits document the major development milestones.

## Production Build

Generate the frontend production build:

```bash
npm run build
```

The compiled application will be available in the `dist` directory.

Preview the production build locally:

```bash
npm run preview
```

A running backend is still required for API-dependent features.

For production deployment, the frontend must be configured with the hosted API address and the backend must provide writable, persistent storage.

## Deployment

The application is publicly deployed using a separate frontend and backend architecture.

### Hosting Infrastructure

| Service | Responsibility |
|---|---|
| GitHub | Source code, documentation, and version control |
| Render | Static React frontend hosting |
| Railway | Hosted JSON Server REST API |
| Railway Volume | Persistent database storage |

### Production Architecture

```text
User's Browser
      |
      v
Render (React Frontend)
      |
      | HTTPS / REST API
      v
Railway (JSON Server)
      |
      v
Persistent Volume (/data/db.json)
```

The production frontend communicates with the hosted backend through HTTPS using the `VITE_API_URL` environment variable.

Render builds the application using Vite and serves the generated `dist` directory.

A rewrite rule is configured to support React Router, allowing nested application routes to remain accessible when opened directly or refreshed.

The Railway backend uses a dedicated startup script to initialize and maintain its persistent database.

### Production Verification

The published application was manually tested to verify:

- Successful retrieval of book records.
- Create, read, update, and delete operations.
- Data persistence.
- Author search and genre filtering.
- Required field and rating validation.
- Application routing and navigation.
- Reading summary calculations.
- Responsive layouts and interface consistency.
- The mandatory Reading-to-Completed acceptance criterion.

The deployed application retains the functionality of the local development version.

### Deployment Limitations

This application is an academic demonstration using a shared mock REST API.

Authentication, individual user accounts, and private collections are outside the project scope.

The hosted collection is shared between visitors and should contain only non-sensitive demonstration data.

Backend availability depends on the hosting plan and available resource credits.

---

Developed as an individual project for the Advanced Web Programming course.
