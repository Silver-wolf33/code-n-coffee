import { createBrowserRouter } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Home from '../pages/Home/Home';
import About from '../pages/About/About';
import ProjectDetails from '../pages/ProjectDetails/ProjectDetails';
import BlogPost from '../pages/BlogPost/BlogPost';
import NotFound from '../pages/NotFound/NotFound';
import { sections } from '../data/siteConfig';

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/about', element: sections.about ? <About /> : <NotFound /> },
      { path: '/projects/:slug', element: sections.projects ? <ProjectDetails /> : <NotFound /> },
      { path: '/blog/:slug', element: sections.blog ? <BlogPost /> : <NotFound /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
