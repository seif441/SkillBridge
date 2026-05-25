import { Outlet } from 'react-router-dom';

/**
 * App — Root layout shell.
 * All child routes defined in routes.jsx are rendered via <Outlet />.
 * Each page manages its own Navbar and Footer.
 */
function App() {
  return <Outlet />;
}

export default App;
