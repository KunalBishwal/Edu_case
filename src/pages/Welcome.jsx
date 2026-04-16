import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'

function Welcome() {
  const navigate = useNavigate()

  return (
    <div className="welcome-page">
      <div className="welcome-spacer" />
      <h1 className="welcome-title">Welcome to PopX</h1>
      <p className="welcome-subtitle">
        Lorem ipsum dolor sit amet,<br />
        consectetur adipiscing elit,
      </p>
      <div className="welcome-buttons">
        <Button variant="primary" onClick={() => navigate('/register')}>
          Create Account
        </Button>
        <Button variant="secondary" onClick={() => navigate('/login')}>
          Already Registered? Login
        </Button>
      </div>
    </div>
  )
}

export default Welcome
