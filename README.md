# GitHub Explorer

A single-page application built with Vue 3 that integrates with the public GitHub REST API.
Built as a take home assignment for WestJet's Junior Web Developer role.

---

## Setup and Run

### Prerequisites
- Node.js 18+
- npm

### Install dependencies
```bash
npm install
```

### Start development server
```bash
npm run dev
```

### Build for production
```bash
npm run build
```


## Key Design and Architectural Decisions

- **Open Issues over Contributors** — the repo detail page shows open issues rather than contributors, as issues give more context about a repository's current state
- **Debounce via Composable** — search debouncing is extracted into a reusable `useDebounce` composable rather than inline logic, keeping it testable and reusable
- **Favorites via Singleton Composable** — `useFavorites` stores shared state outside the function so all components reference the same reactive array without needing a global store
- **Client-side Filter and Sort** — language filtering and sorting by stars or last updated are handled client-side on the current result set to avoid extra API calls
- **Component Decomposition** — the search page is split into `SearchBar`, `SearchResults`, and `EmptyState` components to keep `SearchPage.vue` focused on state orchestration only

---

## Known Limitations

- GitHub's search API caps results at 1,000 per query regardless of total count
- Language filter and sort only apply to currently loaded results, not all available results
- Unauthenticated requests are rate limited to 10 search requests per minute


## Potential Future Improvements

- Improve UI with skeleton loading states instead of plain text loaders
- Add transition animations for card mount/unmount
- Add a back-to-top button for long search result lists
- Make the app fully responsive for smaller mobile screen sizes
- Add unit tests for composables using Vitest
- Add authenticated GitHub API requests to raise rate limits
- Add caching for recent searches to avoid redundant API calls
- Add ARIA labels and keyboard navigation for better accessibility
- Add Pinia if state management needs grow beyond the current composable pattern