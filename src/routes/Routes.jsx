import { createBrowserRouter } from "react-router-dom";
import Root from "../root/Root";
import ErrorPage from "../pages/ErrorPage";
import Home from "../pages/Home";
import About from "../pages/About";
import BestAgents from "../components/BestAgents";
import Properties from "../pages/Properties";
import Gallery from "../pages/Gallery";
import Blog from "../pages/Blog";

const Routes = createBrowserRouter([
  {
    path: '/',
    element: <Root />,
    errorElement: <ErrorPage />,
    children: [
      { path: '', element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'agents', element: <BestAgents /> },
      { path: 'properties', element: <Properties /> },
      { path: 'gallery', element: <Gallery /> },
      { path: 'blog', element: <Blog /> },
    ]
  }
])

export default Routes;