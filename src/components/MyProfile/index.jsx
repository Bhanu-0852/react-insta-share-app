import {useState, useEffect} from 'react'
import Cookies from 'js-cookie'
import {TailSpin} from 'react-loader-spinner'

import Header from '../Header'
import Profile from '../Profile'
import FailureView from '../FailureView'
import apiStatusConstants from '../../constants/APIConstants'

import './index.css'

const MyProfile = () => {
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  const [profileData, setProfileData] = useState({})

  const getProfileData = async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/insta-share/my-profile'
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const data = await response.json()
      const formattedData = {
        id: data.profile.id,
        userId: data.profile.user_id,
        userName: data.profile.user_name,
        profilePic: data.profile.profile_pic,
        followersCount: data.profile.followers_count,
        followingCount: data.profile.following_count,
        userBio: data.profile.user_bio,
        postsCount: data.profile.posts_count,
        posts: data.profile.posts.map(eachPost => ({
          id: eachPost.id,
          image: eachPost.image,
        })),
        stories: data.profile.stories.map(eachStory => ({
          id: eachStory.id,
          image: eachStory.image,
        })),
      }
      setProfileData(formattedData)
      setApiStatus(apiStatusConstants.success)
    } else {
      setApiStatus(apiStatusConstants.failure)
    }
  }

  useEffect(() => {
    getProfileData()
  }, [])

  const renderLoadingView = () => (
    <div className="profile-loader-container" data-testid="loader">
      <TailSpin color="#4094EF" height={50} width={50} />
    </div>
  )

  const renderFailureView = () => <FailureView onRetry={getProfileData} />

  const renderSuccessView = () => (
    <Profile profileData={profileData} altPrefix="my" />
  )

  const renderProfile = () => {
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return renderLoadingView()
      case apiStatusConstants.success:
        return renderSuccessView()
      case apiStatusConstants.failure:
        return renderFailureView()
      default:
        return null
    }
  }

  return (
    <>
      <Header />
      <div className="profile-page-container">{renderProfile()}</div>
    </>
  )
}

export default MyProfile
