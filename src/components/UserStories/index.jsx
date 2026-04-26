import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import {useState, useEffect} from 'react'
import Cookies from 'js-cookie'
import Slider from 'react-slick'
import {TailSpin} from 'react-loader-spinner'

import UserStory from '../UserStory'
import FailureView from '../FailureView'
import UserStoriesModal from '../UserStoriesModal'

/* Centralized Constants */
import apiStatusConstants from '../../constants/APIConstants'
import {reactSlickSettings} from '../../constants/UIConstants'

import './index.css'

const UserStories = () => {
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  const [userStoriesData, setUserStoriesData] = useState([])

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalStoryUrl, setModalStoryUrl] = useState('')

  const openModal = url => {
    setModalStoryUrl(url)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
  }

  useEffect(() => {
    getStories()
  }, [])

  const getStories = async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/insta-share/stories'
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const data = await response.json()
      const formattedData = data.users_stories.map(eachStory => ({
        userId: eachStory.user_id,
        userName: eachStory.user_name,
        storyUrl: eachStory.story_url,
      }))
      setUserStoriesData(formattedData)
      setApiStatus(apiStatusConstants.success)
    } else {
      setApiStatus(apiStatusConstants.failure)
    }
  }

  const renderSlider = () => (
    <div className="slick-wrapper">
      {/* Spread the settings from your UIConstants.js */}
      <Slider {...reactSlickSettings}>
        {userStoriesData.map(eachStory => (
          <div
            key={eachStory.userId}
            onClick={() => openModal(eachStory.storyUrl)}
          >
            <UserStory storyDetails={eachStory} />
          </div>
        ))}
      </Slider>
    </div>
  )

  const renderLoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <TailSpin color="#4094EF" height={50} width={50} />
    </div>
  )

  const renderFailureView = () => <FailureView onRetry={getStories} />

  const renderStoriesContent = () => {
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return renderLoadingView()
      case apiStatusConstants.success:
        return renderSlider()
      case apiStatusConstants.failure:
        return renderFailureView()
      default:
        return null
    }
  }

  return (
    <div className="user-stories-container">
      {renderStoriesContent()}
      <UserStoriesModal
        isOpen={isModalOpen}
        onClose={closeModal}
        storyUrl={modalStoryUrl}
      />
    </div>
  )
}

export default UserStories
