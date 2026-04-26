import {Navigate} from 'react-router-dom'
import Cookies from 'js-cookie'

const ProtectedRoute = ({children}) => {
  const token = Cookies.get('jwt_token')
  
  if (token === undefined) {
    // Navigate is the v7 replacement for Redirect
    return <Navigate to="/login" replace />
  }
  
  return children
}

export default ProtectedRoute