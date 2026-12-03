import { useState } from "react"
import { useNavigate } from "react-router-dom"

const LoginForm = ({ handleLogin }) => {
    const [password, setPassword] = useState('')
    const [username, setUsername] = useState('')
    const navigate = useNavigate()

    const onSubmit = async (event) => {
        event.preventDefault()
        const loggedIn = await handleLogin({ username, password })
        if (loggedIn) {
            setUsername('')
            setPassword('')
            navigate('/')
        }
    }
    
    
    return (
    <div>
        <h2>Log in to blog app</h2>
        <form onSubmit={onSubmit}>
        <div>
            <label>
            username
            <input
                type="text"
                value={username}
                onChange={({ target }) => setUsername(target.value)}
            />
            </label>
        </div>
        <div>
            <label>
            password
            <input
                type="password"
                value={password}
                onChange={({ target }) => setPassword(target.value)}
            />
            </label>
        </div>
        <button type="submit">login</button>
        </form>
    </div>
    )
}
export default LoginForm