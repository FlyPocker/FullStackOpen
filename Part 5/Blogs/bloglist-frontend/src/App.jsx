import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Blog from './components/Blog'
import blogService from './services/blogs'
import loginService from './services/login'
import Notification from './components/Notification'
import BlogForm from './components/BlogForm'
import Home from './components/Home'
import LoginForm from './components/LoginForm'
import ErrorBoundary from './components/ErrorBoundary'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(null)
  const [notificationMessage, setNotificationMessage] = useState(null)

  useEffect(() => {
    blogService.getAll()
      .then((blogs) => setBlogs(blogs))
      .catch(() => handleNotification('Error loading blogs'))
  }, [])

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogappUser')
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON)
      setUser(user)
      blogService.setToken(user.token)
      handleNotification(`Zalogowano jako ${user.name}`)
    }
  }, [])

  const handleNotification = (message) => {
    setNotificationMessage(message)
    setTimeout(() => {
      setNotificationMessage(null)
    }, 5000)
  }

  const handleLogin = async ({ username, password }) => {
    try {
      const user = await loginService.login({ username, password })
      setUser(user)
      blogService.setToken(user.token)
      window.localStorage.setItem('loggedBlogappUser', JSON.stringify(user))
      handleNotification(`Zalogowano jako ${user.name}`)
      return true
    } catch (error) {
      handleNotification(error.response?.data?.error || 'Login failed')
      return false
    }
  }

  const handleLogout = () => {
    setUser(null)
    window.localStorage.removeItem('loggedBlogappUser')
    handleNotification('Wylogowano')
  }

  const handleCreateBlog = (blogObject) => {
    blogService.create(blogObject).then((returnedBlog) => {
      returnedBlog.user = user
      setBlogs((currentBlogs) => currentBlogs.concat(returnedBlog))
      handleNotification('Blog utworzony')
    }).catch(() => {
      handleNotification('Blog creation failed')
    })
  }
  const handleRemoveBlog = async (blogID) => {
    try {
      await blogService.remove(blogID)
      setBlogs((currentBlogs) => currentBlogs.filter((blog) => blog.id !== blogID))
    } catch {
      handleNotification('Blad usuwania')
    }
  }

  const handleLike = async (id, blogToUpdate) => {
    try {
      const returnedBlog = await blogService.update(id, blogToUpdate)
      setBlogs((currentBlogs) =>
        currentBlogs.map((blog) => (blog.id !== id ? blog : returnedBlog))
      )
    } catch {
      handleNotification('Blad likowania')
    }
  }

  const padding = {
    padding: 5,
  }

  return (
    <Router>
      <div>
        <Link style={padding} to="/">
          blogs
        </Link>
        <Link style={padding} to="/create">
          new blog
        </Link>
        {user === null ? (
          <Link style={padding} to="/login">
            login
          </Link>
        ) : (
          <button style={padding} onClick={handleLogout}>
            logout
          </button>
        )}
      </div>
      <Notification message={notificationMessage} />
      <ErrorBoundary>
        <Routes>
          <Route
            path="/"
            element={
              <Home
                blogs={blogs}
              />
            }
          />
          <Route
            path="/blogs/:id"
            element={
              <Blog
                blogs={blogs}
                handleLike={handleLike}
                handleRemove={handleRemoveBlog}
                user={user}
              />
            }
          />
          <Route
            path="/login"
            element={<LoginForm handleLogin={handleLogin} />}
          />
          <Route
            path="/create"
            element={<BlogForm createBlog={handleCreateBlog} />}
          />
          <Route path="*" element={<div>404 Not Found</div>} />
        </Routes>
      </ErrorBoundary>
    </Router>
  )
}

export default App
