import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Dashboard.css'

const Dashboard = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  if (!user) {
    return <div>Загрузка...</div>
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h1>Добро пожаловать, {user.first_name}!</h1>
        <div className="user-info">
          <div className="info-row">
            <span className="label">Имя:</span>
            <span className="value">{user.first_name}</span>
          </div>
          <div className="info-row">
            <span className="label">Фамилия:</span>
            <span className="value">{user.last_name}</span>
          </div>
          <div className="info-row">
            <span className="label">Email:</span>
            <span className="value">{user.email}</span>
          </div>
          <div className="info-row">
            <span className="label">Роль:</span>
            <span className="value">{user.role}</span>
          </div>
          <div className="info-row">
            <span className="label">Дата регистрации:</span>
            <span className="value">
              {new Date(user.created_at).toLocaleDateString('ru-RU')}
            </span>
          </div>
        </div>
        <button onClick={handleLogout} className="btn-logout">
          Выйти
        </button>
      </div>
    </div>
  )
}

export default Dashboard

