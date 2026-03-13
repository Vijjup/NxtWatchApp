import NxtWatchAppContext from '../../context/NxtWatchAppContext'

import Header from '../Header'
import Sidebar from '../Sidebar'
import SavedVideoListItem from '../SavedVideosListItem'

import {
  SavedVideosContainer,
  SavedVideosSidebarBodyContainer,
  SavedVideosBodyContainer,
  SavedVideosTitleContainer,
  SavedVideosIconContainer,
  SavedVideosIcon,
  SavedVideosTitle,
  SavedVideosListContainer,
  NoSavedVideosViewContainer,
  NoSavedVideosImg,
  NoSavedVideosTitle,
  NoSavedVideosDescription,
} from './styledComponent'

const SavedVideos = () => (
  <NxtWatchAppContext.Consumer>
    {value => {
      const {isDarkTheme, savedVideos} = value

      const renderSavedVideosSuccessView = () => (
        <SavedVideosBodyContainer isDarkTheme={isDarkTheme}>
          <SavedVideosTitleContainer
            isDarkTheme={isDarkTheme}
            data-testid="banner"
          >
            <SavedVideosIconContainer isDarkTheme={isDarkTheme}>
              <SavedVideosIcon />
            </SavedVideosIconContainer>
            <SavedVideosTitle isDarkTheme={isDarkTheme}>
              Saved Videos
            </SavedVideosTitle>
          </SavedVideosTitleContainer>

          <SavedVideosListContainer>
            {savedVideos.map(eachVideo => (
              <SavedVideoListItem
                key={eachVideo.id}
                savedVideoDetails={eachVideo}
              />
            ))}
          </SavedVideosListContainer>
        </SavedVideosBodyContainer>
      )

      const renderNoSavedVideosView = () => (
        <NoSavedVideosViewContainer isDarkTheme={isDarkTheme}>
          <NoSavedVideosImg
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
            alt="no saved videos"
          />
          <NoSavedVideosTitle isDarkTheme={isDarkTheme}>
            No saved videos found
          </NoSavedVideosTitle>
          <NoSavedVideosDescription isDarkTheme={isDarkTheme}>
            You can save your videos while watching them
          </NoSavedVideosDescription>
        </NoSavedVideosViewContainer>
      )

      return (
        <SavedVideosContainer
          data-testid="savedVideos"
          isDarkTheme={isDarkTheme}
        >
          <Header />
          <SavedVideosSidebarBodyContainer>
            <Sidebar />
            {savedVideos.length > 0
              ? renderSavedVideosSuccessView()
              : renderNoSavedVideosView()}
          </SavedVideosSidebarBodyContainer>
        </SavedVideosContainer>
      )
    }}
  </NxtWatchAppContext.Consumer>
)

export default SavedVideos
