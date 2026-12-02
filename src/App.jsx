import { Route, Routes } from 'react-router'
import './App.css'
import Header from './components/common/Header.jsx'
import BlogPostsPage from './components/blog/BlogPostsPage.jsx'
import IndividualBlogPost from './components/blog/IndividualBlogPost.jsx'
import Footer from './components/common/Footer.jsx'
import ContactPage from './components/contact/ContactPage.jsx'

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <Routes>
        <Route path="/" element={<BlogPostsPage />} />
        <Route path="/posts/:id" element={<IndividualBlogPost />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
