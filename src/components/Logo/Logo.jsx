import { Link } from 'react-router-dom'
import logo from '../../assets/otimizadas/logo-principal.webp'
import './Logo.css'

export default function Logo({ size = 'md' }) {
  return (
    <Link to="/" className={`logo logo--${size}`} aria-label="English Coach Idiomas — início">
      <img src={logo} alt="English Coach Idiomas" width="320" height="109" />
    </Link>
  )
}
