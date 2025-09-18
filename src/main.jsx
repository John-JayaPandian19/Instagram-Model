import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import DisplayStory from './DisplayStory.jsx'
import Profile from './Profile.jsx'

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <App/>
    },
    {
      path: "/story/:id/:tot",
      element: <DisplayStory/>
    },
    {
      path: "/profile",
      element: <Profile/>
    }
  ]
)

createRoot(document.getElementById('root')).render(
    <RouterProvider router={router}/>
)

// npx json-server --watch db/db.json --port 3001 --static ./data
