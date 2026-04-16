import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Input from '../components/Input'
import Button from '../components/Button'

function Register() {
  const navigate = useNavigate()
  const [agency, setAgency] = useState('yes')

  return (
    <div className="register-page">
      <h1 className="register-title">
        Create your<br />PopX account
      </h1>
      <div className="register-form">
        <Input
          label="Full Name"
          placeholder="Marry Doe"
          required
          defaultValue="Marry Doe"
        />
        <Input
          label="Phone number"
          placeholder="Marry Doe"
          required
          defaultValue="Marry Doe"
        />
        <Input
          label="Email address"
          type="email"
          placeholder="Marry Doe"
          required
          defaultValue="Marry Doe"
        />
        <Input
          label="Password "
          type="text"
          placeholder="Marry Doe"
          required
          defaultValue="Marry Doe"
        />
        <Input
          label="Company name"
          placeholder="Marry Doe"
          defaultValue="Marry Doe"
        />
        <div className="radio-group">
          <p className="radio-group-label">
            Are you an Agency?<span className="required">*</span>
          </p>
          <div className="radio-options">
            <label className="radio-option">
              <input
                type="radio"
                name="agency"
                value="yes"
                checked={agency === 'yes'}
                onChange={() => setAgency('yes')}
              />
              <span>Yes</span>
            </label>
            <label className="radio-option">
              <input
                type="radio"
                name="agency"
                value="no"
                checked={agency === 'no'}
                onChange={() => setAgency('no')}
              />
              <span>No</span>
            </label>
          </div>
        </div>
        <div className="register-spacer" />
        <div className="register-btn-wrapper">
          <Button variant="primary" onClick={() => navigate('/account')}>
            Create Account
          </Button>
        </div>
      </div>
    </div>
  )
}

export default Register
