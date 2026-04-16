import profileImg from '../assets/profile.png'

function Account() {
  return (
    <div className="account-page">
      <div className="account-header">
        <h1 className="account-header-title">Account Settings</h1>
      </div>
      <div className="account-body">
        <div className="account-profile">
          <div className="profile-info">
            <div className="profile-avatar-container">
              <img
                src={profileImg}
                alt="Marry Doe"
                className="profile-avatar"
              />
              <div className="profile-camera-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                  <path d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4z" />
                  <path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z" />
                </svg>
              </div>
            </div>
            <div className="profile-details">
              <span className="profile-name">Marry Doe</span>
              <span className="profile-email">Marry@Gmail.Com</span>
            </div>
          </div>
          <p className="profile-description">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
          </p>
        </div>
        <hr className="account-divider" />
        <div className="account-spacer" />
        <hr className="account-divider account-divider-bottom" />
      </div>
    </div>
  )
}

export default Account
