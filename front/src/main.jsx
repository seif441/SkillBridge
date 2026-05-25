import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';

/* ── Styles — ordered: global first, then components, then responsive last ── */
import './styles/global.css';
import './styles/navbar.css';
import './styles/footer.css';
import './styles/home.css';
import './styles/categories.css';
import './styles/cards.css';
import './styles/services.css';
import './styles/serviceDetail.css';
import './styles/filters.css';
import './styles/chat.css';
import './styles/responsive.css';

import { routes } from './routes.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={routes} />
  </StrictMode>,
);
