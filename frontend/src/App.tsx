import { Suspense } from 'react';
import Router from './router/Router';

const App = () => (
  <Suspense fallback={<p>Loading…</p>}>
    <Router />
  </Suspense>
);

export default App;
