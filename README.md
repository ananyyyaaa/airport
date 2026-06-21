# Airport Autocomplete

## Stack Chosen

I chose **React** for this implementation.

React provides a component-based architecture that makes it easy to separate concerns such as the search input, dropdown list, and airport item components. State management with hooks (`useState`, `useEffect`, and `useMemo`) is enough.React was easy for me to understand and relate with the backend functinalities

---

## How to Run

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

### Open in Browser

Vite will start a local development server, typically at:

```text
http://localhost:5173
```

---

## Questions

### 1. How does your autocomplete avoid filtering on every keystroke, and why does that matter?

The autocomplete uses a custom debounce hook with a delay of approximately 300 milliseconds. Instead of filtering the airport list immediately on every key press, the application waits until the user pauses typing before performing the search. This reduces unnecessary computations and re-renders, resulting in a smoother user experience. Debouncing becomes increasingly important as the dataset grows because it prevents expensive filtering operations from running excessively.

### 2. How is the dropdown's keyboard navigation kept in sync with the mouse hover state? (Or: how would you keep them in sync?)

Keyboard navigation is managed through a `focusedIndex` state that tracks the currently highlighted dropdown item. The same state can be updated when a user hovers over an item with the mouse, ensuring that both keyboard and mouse interactions reference the same source of truth. This keeps visual highlighting consistent regardless of the interaction method. Using a single state value avoids conflicts between keyboard focus and mouse hover behavior.

### 3. If we asked you to support 10,000 airports instead of 34, what ONE change would you make first?

The first change I would make is to introduce list virtualization using a library such as `react-window`. Virtualization ensures that only the visible items are rendered to the DOM instead of rendering thousands of elements at once. This significantly improves rendering performance and reduces memory usage. Combined with the existing debounce logic, it would allow the autocomplete to remain responsive even with a much larger dataset.

---

## Known Limitations

* The matching logic currently performs a simple case-insensitive substring search and does not rank results by relevance.
* Mouse hover and keyboard focus can be improved further to ensure perfect synchronization in all edge cases.
* The application currently loads all airport data into memory and performs client-side filtering; for extremely large datasets, a server-side search solution would be more scalable.
* Styling is intentionally minimal and could be refined for user experience.
