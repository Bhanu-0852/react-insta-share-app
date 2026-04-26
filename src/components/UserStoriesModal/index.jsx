import Modal from 'react-modal'
import {IoClose} from 'react-icons/io5'

import {customStyles} from '../../constants/UIConstants'
import './index.css'

// This binds the modal to app element for screen reader accessibility
//Modal.setAppElement('#root')

const UserStoriesModal = props => {
  const {isOpen, onClose, storyUrl} = props

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      style={customStyles}
      contentLabel="Story Modal"
    >
      <div className="modal-content-container">
        <button
          type="button"
          className="modal-close-button"
          onClick={onClose}
          data-testid="closeIcon"
        >
          <IoClose className="close-icon" />
        </button>
        <div className="modal-image-container">
          <img src={storyUrl} alt="user story" className="modal-story-image" />
        </div>
      </div>
    </Modal>
  )
}

export default UserStoriesModal
