import Home from './Home'
import VideoPage from './VideoPage'
import './App.css'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
function App() {
  const router = createBrowserRouter([
    {
      path:'/',
      element:<Home/>
    },
    {
      path:'/videoPage/:id',
      element:<VideoPage/>
    }

  ])

  return (
    <div>
      <RouterProvider router={router}/>
    </div>
  )
}

export default App
