import {Component} from 'react'
import Cookies from 'js-cookie'

import Loader from 'react-loader-spinner'

import NxtWatchAppContext from '../../context/NxtWatchAppContext'
import Header from '../Header'
import Sidebar from '../Sidebar'
import GamingVideoListItem from '../GamingVideoListItem'

import {
  GamingContainer,
  GamingSidebarBodyContainer,
  GamingBodyContainer,
  GamingIconTitleContainer,
  GamingIconContainer,
  GamingIcon,
  GamingTitle,
  GamingVideosListContainer,
  GamingFailureViewContainer,
  GamingFailureImg,
  GamingFailureTitle,
  GamingFailureDescription,
  GamingFailureRetryButton,
  GamingLoaderContainer,
} from './styledComponent'

const apiConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  loading: 'LOADING',
}

class Gaming extends Component {
  state = {apiState: apiConstants.initial, gamingVideosList: []}

  componentDidMount() {
    this.getGamingVideos()
  }

  getGamingVideos = async () => {
    this.setState({apiState: apiConstants.loading})

    const gamingVideosApiUrl = 'https://apis.ccbp.in/videos/gaming'
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(gamingVideosApiUrl, options)
    if (response.ok) {
      const data = await response.json()
      const formattedVideosList = data.videos.map(eachItem => ({
        id: eachItem.id,
        title: eachItem.title,
        thumbNailUrl: eachItem.thumbnail_url,
        viewCount: eachItem.view_count,
      }))
      this.setState({
        apiState: apiConstants.success,
        gamingVideosList: formattedVideosList,
      })
    } else {
      this.setState({apiState: apiConstants.failure})
    }
  }

  renderGamingBodyView = () => {
    const {apiState} = this.state

    switch (apiState) {
      case apiConstants.success:
        return this.renderGamingSuccessView()
      case apiConstants.failure:
        return this.renderGamingFailureView()
      case apiConstants.loading:
        return this.renderGamingLoadingView()
      default:
        return null
    }
  }

  renderGamingSuccessView = () => {
    const {gamingVideosList} = this.state

    return (
      <NxtWatchAppContext.Consumer>
        {value => {
          const {isDarkTheme} = value
          return (
            <GamingBodyContainer isDarkTheme={isDarkTheme}>
              <GamingIconTitleContainer
                isDarkTheme={isDarkTheme}
                data-testid="banner"
              >
                <GamingIconContainer isDarkTheme={isDarkTheme}>
                  <GamingIcon />
                </GamingIconContainer>
                <GamingTitle isDarkTheme={isDarkTheme}>Gaming</GamingTitle>
              </GamingIconTitleContainer>
              <GamingVideosListContainer>
                {gamingVideosList.map(eachItem => (
                  <GamingVideoListItem
                    key={eachItem.id}
                    gamingVideoItem={eachItem}
                  />
                ))}
              </GamingVideosListContainer>
            </GamingBodyContainer>
          )
        }}
      </NxtWatchAppContext.Consumer>
    )
  }

  renderGamingFailureView = () => (
    <NxtWatchAppContext.Consumer>
      {value => {
        const {isDarkTheme} = value
        return (
          <GamingFailureViewContainer isDarkTheme={isDarkTheme}>
            <GamingFailureImg
              src={
                isDarkTheme
                  ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
                  : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
              }
              alt="failure view"
            />
            <GamingFailureTitle isDarkTheme={isDarkTheme}>
              Oops! Something Went Wrong
            </GamingFailureTitle>
            <GamingFailureDescription isDarkTheme={isDarkTheme}>
              We are having some trouble to complete your request. <br />
              Please try again.
            </GamingFailureDescription>
            <GamingFailureRetryButton onClick={this.getGamingVideos}>
              Retry
            </GamingFailureRetryButton>
          </GamingFailureViewContainer>
        )
      }}
    </NxtWatchAppContext.Consumer>
  )

  renderGamingLoadingView = () => (
    <GamingLoaderContainer data-testid="loader">
      <Loader type="ThreeDots" color="#3b82f6" height="50" width="50" />
    </GamingLoaderContainer>
  )

  render() {
    return (
      <NxtWatchAppContext.Consumer>
        {value => {
          const {isDarkTheme} = value

          return (
            <GamingContainer data-testid="gaming" isDarkTheme={isDarkTheme}>
              <Header />
              <GamingSidebarBodyContainer>
                <Sidebar />
                {this.renderGamingBodyView()}
              </GamingSidebarBodyContainer>
            </GamingContainer>
          )
        }}
      </NxtWatchAppContext.Consumer>
    )
  }
}

export default Gaming
