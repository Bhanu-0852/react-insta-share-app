import {useState} from 'react'
import {Link, useNavigate, useLocation} from 'react-router-dom'
import Cookies from 'js-cookie'
import {FaSearch} from 'react-icons/fa'
import {FiMenu} from 'react-icons/fi'
import {IoCloseCircle} from 'react-icons/io5'

import './index.css'

const Header = props => {
  const {searchInput = '', changeSearchInput, enterSearch} = props
  const [showMenu, setShowMenu] = useState(false)
  const [showMobileSearch, setShowMobileSearch] = useState(false)
  const [localSearch, setLocalSearch] = useState('')

  const navigate = useNavigate()
  const location = useLocation()
  const currentPath = location.pathname

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login', {replace: true})
  }

  const onChangeSearch = event => {
    if (changeSearchInput) {
      changeSearchInput(event.target.value)
    } else {
      setLocalSearch(event.target.value)
    }
  }

  const onClickSearch = () => {
    if (enterSearch) {
      enterSearch()
    } else if (currentPath !== '/') {
      // FIX: Pack the typed word into the router state!
      navigate('/', {state: {autoSearch: localSearch}})
    }
  }

  const onKeyDownSearch = event => {
    if (event.key === 'Enter') {
      if (enterSearch) {
        enterSearch()
      } else if (currentPath !== '/') {
        // FIX: Pack the typed word into the router state!
        navigate('/', {state: {autoSearch: localSearch}})
      }
    }
  }

  const displaySearch = changeSearchInput ? searchInput : localSearch

  return (
    <nav className="nav-header">
      <div className="nav-content-container">
        <Link to="/" className="nav-brand-link">
          <img
            src="https://res.cloudinary.com/dakquidzb/image/upload/v1776844565/logologin_logo_trmip4.png"
            alt="website logo"
            className="header-logo"
          />
          <h1 className="header-title">Insta Share</h1>
        </Link>
        <button
          type="button"
          className="hamburger-button"
          onClick={() => setShowMenu(!showMenu)}
        >
          <FiMenu className="hamburger-icon" />
        </button>

        <div className="desktop-nav-menu">
          <div className="search-bar-container">
            <input
              type="text"
              className="search-input"
              placeholder="Search Caption"
              value={displaySearch}
              onChange={onChangeSearch}
              onKeyDown={onKeyDownSearch}
            />
            <button
              type="button"
              className="search-button"
              data-testid="searchIcon"
              onClick={onClickSearch}
            >
              <FaSearch className="search-icon" />
            </button>
          </div>
          <Link
            to="/"
            className={`nav-link ${currentPath === '/' ? 'active-link' : ''}`}
          >
            Home
          </Link>
          <Link
            to="/my-profile"
            className={`nav-link ${
              currentPath === '/my-profile' ? 'active-link' : ''
            }`}
          >
            Profile
          </Link>
          <button
            type="button"
            className="logout-button"
            onClick={onClickLogout}
          >
            Logout
          </button>
        </div>
      </div>

      {showMenu && (
        <div className="mobile-nav-menu">
          <ul className="mobile-nav-links-list">
            <li className="mobile-nav-item">
              <Link
                to="/"
                className={`nav-link ${
                  currentPath === '/' ? 'active-link' : ''
                }`}
              >
                Home
              </Link>
            </li>
            <li className="mobile-nav-item">
              <button
                type="button"
                className={`mobile-search-toggle ${
                  showMobileSearch ? 'active-link' : ''
                }`}
                onClick={() => setShowMobileSearch(!showMobileSearch)}
              >
                Search
              </button>
            </li>
            <li className="mobile-nav-item">
              <Link
                to="/my-profile"
                className={`nav-link ${
                  currentPath === '/my-profile' ? 'active-link' : ''
                }`}
              >
                Profile
              </Link>
            </li>
            <li className="mobile-nav-item">
              <button
                type="button"
                className="logout-button"
                onClick={onClickLogout}
              >
                Logout
              </button>
            </li>
            <li className="mobile-nav-item">
              <button
                type="button"
                className="close-menu-button"
                onClick={() => setShowMenu(false)}
              >
                <IoCloseCircle className="close-icon" />
              </button>
            </li>
          </ul>

          {showMobileSearch && (
            <div className="search-bar-container mobile-search-bar">
              <input
                type="text"
                className="search-input"
                placeholder="Search Caption"
                value={displaySearch}
                onChange={onChangeSearch}
                onKeyDown={onKeyDownSearch}
              />
              <button
                type="button"
                className="search-button"
                data-testid="searchIcon"
                onClick={onClickSearch}
              >
                <FaSearch className="search-icon" />
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  )
}

export default Header
