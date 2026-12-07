import { createBrowserRouter, Navigate } from 'react-router-dom';

export const router = createBrowserRouter(
  [
    { path: '/', element: <Navigate to="/dashboard" replace /> },
    { path: '/login', element: <div>Login</div> },
    { path: '/register', element: <div>Register</div> },
    { path: '/dashboard', element: <div>Dashboard</div> },
    { path: '/tasks', element: <div>Tasks</div> },
    { path: '/notes', element: <div>Notes</div> },
    { path: '/calendar', element: <div>Calendar</div> },
    { path: '/expenses', element: <div>Expenses</div> },
    { path: '/bookmarks', element: <div>Bookmarks</div> },
    { path: '/files', element: <div>Files</div> },
    { path: '/subscriptions', element: <div>Subscriptions</div> },
    { path: '/habits', element: <div>Habits</div> },
    { path: '/utilities', element: <div>Utilities</div> },
    { path: '/search', element: <div>Global Search</div> },
    { path: '/notifications', element: <div>Notifications</div> },
    { path: '/settings', element: <div>Settings</div> },
    { path: '/profile', element: <div>Profile</div> },
  ],
  { basename: import.meta.env.BASE_URL }
);
