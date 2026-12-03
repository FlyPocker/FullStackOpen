import { useState } from 'react'
import Authors from './components/Authors'
import Books from './components/Books'
import NewBook from './components/NewBook'
import LoginForm from './components/LoginForm'
import Recommended from './components/Recomended'
import { useApolloClient } from '@apollo/client/react'

const App = () => {
  const [page, setPage] = useState('authors')
  const [token, setToken] = useState(localStorage.getItem('library-user-token'))
  const [error, setError] = useState(null)
  const client = useApolloClient()

  const handleLogout = () => {
    setPage('authors')
    setToken(null)
    setError(null)
    localStorage.clear()
    client.resetStore()
  }

  const handleLogin = async () => {
    await client.resetStore()
    setPage('authors')
  }

  return (
    <div>
      {error && <div role="alert">{error}</div>}
      <div>
        <button onClick={() => setPage('authors')}>authors</button>
        <button onClick={() => setPage('books')}>books</button>
        
        {token 
        ? <>
          <button onClick={() => setPage('recommended')}>recommend</button>
          <button onClick={() => setPage('add')}>add book</button>
          <button onClick={handleLogout}>logout</button> 
        </>
        : <button onClick={() => setPage('login')}>login</button>
          }
      </div>

      <Authors show={page === 'authors'} token={token} />

      <Books show={page === 'books'} />

      <Recommended show={page === 'recommended'} />

      <NewBook show={page === 'add'} />
      
      <LoginForm
        show={page === 'login'}
        setError={setError}
        setToken={setToken}
        onLogin={handleLogin}
      />
    </div>
  )
}

export default App
