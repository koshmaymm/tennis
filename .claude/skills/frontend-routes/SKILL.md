---
name: frontend-routes
description: Project rules for route entry folders in frontend/src/pages (HomePage, AboutPage). Use before adding, renaming or editing a route page or wiring a route in the router.
---

# Frontend routes

- Each route is a folder in `frontend/src/pages/`, named `<Name>Page` (`HomePage`, `AboutPage`).
- A page folder contains `index.tsx` and, optionally, `index.css`. No other files.
- `index.tsx` only imports its content page (plus `index.css` if present), wraps it in a `<Name>Page` arrow component and default-exports it, nothing else:
  ```tsx
  import Home from 'pages/Home';

  const HomePage = () => <Home />;

  export default HomePage;
  ```
- With page styles, import the CSS file for its side effect (keep the `.css` extension) and put the page block class on one wrapper element:
  ```tsx
  import Home from 'pages/Home';
  import './index.css';

  const HomePage = () => (
    <div className="home-page">
      <Home />
    </div>
  );

  export default HomePage;
  ```
- Import routes by folder through the alias: `import HomePage from 'routes/HomePage';`
- The content page itself lives in `frontend/src/components/pages/`; see the `frontend-components` skill for its rules.
