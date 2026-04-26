import {useState, useEffect} from 'react'
import {useLocation} from 'react-router-dom'
import Cookies from 'js-cookie'
import {TailSpin} from 'react-loader-spinner'

import Header from '../Header'
import UserStories from '../UserStories'
import PostsList from '../PostsList'
import Post from '../Post'
import FailureView from '../FailureView'
import apiStatusConstants from '../../constants/APIConstants'

import './index.css'

const Home = () => {
  const location = useLocation()

  // Unpack the search query from the Profile page (if there is one)
  const autoSearchQuery = location.state?.autoSearch || ''

  const [searchInput, setSearchInput] = useState(autoSearchQuery)
  const [searchApiStatus, setSearchApiStatus] = useState(
    apiStatusConstants.initial,
  )
  const [searchResults, setSearchResults] = useState([])

  const getSearchResults = async (query = searchInput) => {
    setSearchApiStatus(apiStatusConstants.inProgress)
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/insta-share/posts?search=${query}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const data = await response.json()
      const formattedData = data.posts.map(eachPost => ({
        postId: eachPost.post_id,
        userId: eachPost.user_id,
        userName: eachPost.user_name,
        profilePic: eachPost.profile_pic,
        postDetails: {
          imageUrl: eachPost.post_details.image_url,
          caption: eachPost.post_details.caption,
        },
        likesCount: eachPost.likes_count,
        comments: eachPost.comments.map(eachComment => ({
          userName: eachComment.user_name,
          userId: eachComment.user_id,
          comment: eachComment.comment,
        })),
        createdAt: eachPost.created_at,
      }))
      setSearchResults(formattedData)
      setSearchApiStatus(apiStatusConstants.success)
    } else {
      setSearchApiStatus(apiStatusConstants.failure)
    }
  }

  // Fire the search immediately if we arrived from another page with a search term!
  useEffect(() => {
    if (autoSearchQuery !== '') {
      getSearchResults(autoSearchQuery)
    }
  }, [])

  const changeSearchInput = text => {
    setSearchInput(text)
  }

  const enterSearch = () => {
    if (searchInput !== '') {
      getSearchResults()
    } else {
      setSearchApiStatus(apiStatusConstants.initial)
    }
  }

  const renderSearchLoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <TailSpin color="#4094EF" height={50} width={50} />
    </div>
  )

  const renderSearchFailureView = () => (
    <FailureView onRetry={() => getSearchResults(searchInput)} />
  )

  const renderSearchSuccessView = () => {
    if (searchResults.length === 0) {
      return (
        <div className="search-not-found-container">
          <img
            src="https://res.cloudinary.com/dakquidzb/image/upload/v1776844566/Groupsearch_img_fpmi9p.png"
            alt="search not found"
            className="search-not-found-image"
          />
          <h1 className="search-not-found-heading">Search Not Found</h1>
          <p className="search-not-found-desc">
            Try different keyword or search again
          </p>
        </div>
      )
    }
    return (
      <ul className="search-results-list">
        {searchResults.map(eachPost => (
          <li key={eachPost.postId} className="post-list-item">
            <Post postDetails={eachPost} />
          </li>
        ))}
      </ul>
    )
  }

  const renderSearchResults = () => {
    switch (searchApiStatus) {
      case apiStatusConstants.inProgress:
        return renderSearchLoadingView()
      case apiStatusConstants.success:
        return renderSearchSuccessView()
      case apiStatusConstants.failure:
        return renderSearchFailureView()
      default:
        return null
    }
  }

  return (
    <>
      <Header
        searchInput={searchInput}
        changeSearchInput={changeSearchInput}
        enterSearch={enterSearch}
      />

      <div className="home-container">
        {searchApiStatus === apiStatusConstants.initial ? (
          <>
            <UserStories />
            <PostsList />
          </>
        ) : (
          <div className="search-results-container">
            <h1 className="search-results-heading">Search Results</h1>
            {renderSearchResults()}
          </div>
        )}
      </div>
    </>
  )
}

export default Home
