import {Component} from 'react'
import Cookies from 'js-cookie'

import Loader from 'react-loader-spinner'

import Header from '../Header'
import Sidebar from '../Sidebar'
import TrendingVideoListItem from '../TrendingVideoListItem'

import NxtWatchAppContext from '../../context/NxtWatchAppContext'

import {
  TrendingContainer,
  TrendingSidebarBodyContainer,
  TrendingBodyContainer,
  TrendingIconTitleContainer,
  TrendingIconContainer,
  TrendingIcon,
  TrendingTitle,
  TrendingVideosListContainer,
  TrendingFailureViewContainer,
  TrendingFailureImg,
  TrendingFailureTitle,
  TrendingFailureDescription,
  TrendingFailureRetryButton,
  TrendingLoaderContainer,
} from './styledComponent'

const apiConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  loading: 'LOADING',
}

class Trending extends Component {
  state = {apiState: apiConstants.initial, trendingVideosList: []}

  componentDidMount() {
    this.getTrendingVideos()
  }

  getTrendingVideos = async () => {
    this.setState({apiState: apiConstants.loading})

    const trendingVideosApiUrl = 'https://apis.ccbp.in/videos/trending'
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(trendingVideosApiUrl, options)
    if (response.ok) {
      const data = await response.json()
      const formattedVideosList = data.videos.map(eachItem => ({
        id: eachItem.id,
        title: eachItem.title,
        thumbNailUrl: eachItem.thumbnail_url,
        name: eachItem.channel.name,
        profileImageUrl: eachItem.channel.profile_image_url,
        viewCount: eachItem.view_count,
        publishedAt: eachItem.published_at,
      }))
      this.setState({
        apiState: apiConstants.success,
        trendingVideosList: formattedVideosList,
      })
    } else {
      this.setState({apiState: apiConstants.failure})
    }
  }

  renderTrendingBodyView = () => {
    const {apiState} = this.state

    switch (apiState) {
      case apiConstants.success:
        return this.renderTrendingSuccessView()
      case apiConstants.failure:
        return this.renderTrendingFailureView()
      case apiConstants.loading:
        return this.renderTrendingLoadingView()
      default:
        return null
    }
  }

  renderTrendingSuccessView = () => {
    const {trendingVideosList} = this.state

    return (
      <NxtWatchAppContext.Consumer>
        {value => {
          const {isDarkTheme} = value
          return (
            <TrendingBodyContainer isDarkTheme={isDarkTheme}>
              <TrendingIconTitleContainer
                isDarkTheme={isDarkTheme}
                data-testid="banner"
              >
                <TrendingIconContainer isDarkTheme={isDarkTheme}>
                  <TrendingIcon />
                </TrendingIconContainer>
                <TrendingTitle isDarkTheme={isDarkTheme}>
                  Trending
                </TrendingTitle>
              </TrendingIconTitleContainer>
              <TrendingVideosListContainer>
                {trendingVideosList.map(eachItem => (
                  <TrendingVideoListItem
                    key={eachItem.id}
                    trendingVideoItem={eachItem}
                  />
                ))}
              </TrendingVideosListContainer>
            </TrendingBodyContainer>
          )
        }}
      </NxtWatchAppContext.Consumer>
    )
  }

  renderTrendingFailureView = () => (
    <NxtWatchAppContext.Consumer>
      {value => {
        const {isDarkTheme} = value
        return (
          <TrendingFailureViewContainer isDarkTheme={isDarkTheme}>
            <TrendingFailureImg
              src={
                isDarkTheme
                  ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
                  : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
              }
              alt="failure view"
            />
            <TrendingFailureTitle isDarkTheme={isDarkTheme}>
              Oops! Something Went Wrong
            </TrendingFailureTitle>
            <TrendingFailureDescription isDarkTheme={isDarkTheme}>
              We are having some trouble to complete your request. <br />
              Please try again.
            </TrendingFailureDescription>
            <TrendingFailureRetryButton onClick={this.getTrendingVideos}>
              Retry
            </TrendingFailureRetryButton>
          </TrendingFailureViewContainer>
        )
      }}
    </NxtWatchAppContext.Consumer>
  )

  renderTrendingLoadingView = () => (
    <TrendingLoaderContainer data-testid="loader">
      <Loader type="ThreeDots" color="#3b82f6" height="50" width="50" />
    </TrendingLoaderContainer>
  )

  render() {
    return (
      <NxtWatchAppContext.Consumer>
        {value => {
          const {isDarkTheme} = value

          return (
            <TrendingContainer data-testid="trending" isDarkTheme={isDarkTheme}>
              <Header />
              <TrendingSidebarBodyContainer>
                <Sidebar />
                {this.renderTrendingBodyView()}
              </TrendingSidebarBodyContainer>
            </TrendingContainer>
          )
        }}
      </NxtWatchAppContext.Consumer>
    )
  }
}

export default Trending
