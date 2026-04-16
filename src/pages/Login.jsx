import { useNavigate } from 'react-router-dom'
import Input from '../components/Input'
import Button from '../components/Button'

function Login() {
  const navigate = useNavigate()

  return (
    <div className="login-page">
      <h1 className="login-title">
        Signin to your<br />PopX account
      </h1>
      <p className="login-subtitle">
        Lorem ipsum dolor sit amet,<br />
        consectetur adipiscing elit,
      </p>
      <div className="login-form">
        <Input
          label="Email Address"
          type="email"
          placeholder="Enter email address"
        />
        <Input
          label="Password"
          type="password"
          placeholder="Enter password"
        />
        <div className="login-btn-wrapper">
          <Button variant="disabled" onClick={() => navigate('/account')}>
            Login
          </Button>
        </div>
      </div>
    </div>
  )
}

export default Login
