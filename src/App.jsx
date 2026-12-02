import { Route, Routes } from 'react-router'
import './App.css'
import Header from './components/common/Header.jsx'
import BlogPostsPage from './components/blog/BlogPostsPage.jsx'
import IndividualBlogPost from './components/blog/IndividualBlogPost.jsx'
import Footer from './components/common/Footer.jsx'
import ContactPage from './components/contact/ContactPage.jsx'
import LoginPage from './auth/LoginPage.jsx'
import ProtectedRoute from './auth/ProtectedRoute.jsx'
import HomePage from './components/home/HomePage.jsx'

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/posts/:id" element={<IndividualBlogPost />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/blog" element={<BlogPostsPage />} />
        </Route>
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
