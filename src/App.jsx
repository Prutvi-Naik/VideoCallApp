import Home from './Home'
import VideoPage from './VideoPage'
import Error from './Error'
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
    },
    {
      path:'/err',
      element:<Error/>
    }

  ])

  return (
    <div>
      <RouterProvider router={router}/>
    </div>
  )
}

export default App
