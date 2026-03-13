import {Component} from 'react'
import Cookies from 'js-cookie'

import Loader from 'react-loader-spinner'

import NxtWatchAppContext from '../../context/NxtWatchAppContext'

import HomeVideoListItem from '../HomeVideoListItem'

import {
  HomeContainer,
  HomeBodyContainer,
  BodyBannerContentContainer,
  SearchBarIconContainer,
  SearchInputBox,
  SearchButtonContainer,
  SearchIcon,
  HomeVideosListContainer,
  HomeFailureViewContainer,
  HomeFailureImage,
  HomeFailureTitle,
  HomeFailureDescription,
  HomeFailureRetryBtn,
  HomeLoaderContainer,
  HomeNoVideosViewContainer,
  HomeNoVideosImage,
  HomeNoVideosTitle,
  HomeNoVideosDescription,
  HomeNoVideosRetryBtn,
} from './styledHome'

import Header from '../Header'
import Sidebar from '../Sidebar'
import Banner from '../Banner'

const apiConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  loading: 'LOADING',
}

class Home extends Component {
  state = {
    searchInput: '',
    apiState: apiConstants.initial,
    videosList: [],
    isBannerDisplayed: true,
  }

  componentDidMount() {
    this.getHomeVideos()
  }

  onClickedCloseIcon = () => {
    this.setState({isBannerDisplayed: false})
  }

  getHomeVideos = async () => {
    this.setState({apiState: apiConstants.loading})

    const {searchInput} = this.state
    const jwtToken = Cookies.get('jwt_token')

    const homeVideosApiUrl = `https://apis.ccbp.in/videos/all?search=${searchInput}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(homeVideosApiUrl, options)

    if (response.ok) {
      const data = await response.json()

      const updatedVideosList = data.videos.map(eachItem => ({
        id: eachItem.id,
        title: eachItem.title,
        thumbNailUrl: eachItem.thumbnail_url,
        name: eachItem.channel.name,
        profileImageUrl: eachItem.channel.profile_image_url,
        viewCount: eachItem.view_count,
        publishedAt: eachItem.published_at,
      }))

      this.setState({
        videosList: updatedVideosList,
        apiState: apiConstants.success,
      })
    } else {
      this.setState({apiState: apiConstants.failure})
    }
  }

  onEnterSearchValue = event => {
    this.setState({searchInput: event.target.value})
  }

  onEnterSearchKey = event => {
    if (event.key === 'Enter') {
      this.getHomeVideos()
    }
  }

  renderHomeVideosView = () => {
    const {apiState} = this.state

    switch (apiState) {
      case apiConstants.success:
        return this.renderHomeSuccessView()
      case apiConstants.failure:
        return this.renderHomeFailureView()
      case apiConstants.loading:
        return this.renderHomeLoadingView()
      default:
        return null
    }
  }

  renderHomeSuccessView = () => {
    const {videosList} = this.state

    if (videosList.length === 0) {
      return this.renderHomeNoVideosView()
    }

    return (
      <HomeVideosListContainer>
        {videosList.map(eachItem => (
          <HomeVideoListItem key={eachItem.id} videoListItem={eachItem} />
        ))}
      </HomeVideosListContainer>
    )
  }

  renderHomeFailureView = () => (
    <NxtWatchAppContext.Consumer>
      {value => {
        const {isDarkTheme} = value

        return (
          <HomeFailureViewContainer>
            <HomeFailureImage
              src={
                isDarkTheme
                  ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
                  : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
              }
              alt="failure view"
            />
            <HomeFailureTitle isDarkTheme={isDarkTheme}>
              Oops! Something Went Wrong
            </HomeFailureTitle>
            <HomeFailureDescription isDarkTheme={isDarkTheme}>
              We are having some trouble to complete your request. <br />
              Please try again.
            </HomeFailureDescription>
            <HomeFailureRetryBtn type="button" onClick={this.getHomeVideos}>
              Retry
            </HomeFailureRetryBtn>
          </HomeFailureViewContainer>
        )
      }}
    </NxtWatchAppContext.Consumer>
  )

  renderHomeNoVideosView = () => (
    <NxtWatchAppContext.Consumer>
      {value => {
        const {isDarkTheme} = value

        return (
          <HomeNoVideosViewContainer>
            <HomeNoVideosImage
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
              alt="no videos"
            />
            <HomeNoVideosTitle isDarkTheme={isDarkTheme}>
              No Search results found
            </HomeNoVideosTitle>
            <HomeNoVideosDescription isDarkTheme={isDarkTheme}>
              Try different key words or remove search filter
            </HomeNoVideosDescription>
            <HomeNoVideosRetryBtn type="button" onClick={this.getHomeVideos}>
              Retry
            </HomeNoVideosRetryBtn>
          </HomeNoVideosViewContainer>
        )
      }}
    </NxtWatchAppContext.Consumer>
  )

  renderHomeLoadingView = () => (
    <HomeLoaderContainer data-testid="loader">
      <Loader type="ThreeDots" color="#3b82f6" height="50" width="50" />
    </HomeLoaderContainer>
  )

  render() {
    const {searchInput, isBannerDisplayed} = this.state

    return (
      <NxtWatchAppContext.Consumer>
        {value => {
          const {isDarkTheme} = value

          return (
            <HomeContainer data-testid="home" isDarkTheme={isDarkTheme}>
              <Header />
              <HomeBodyContainer>
                <Sidebar />
                <BodyBannerContentContainer isDarkTheme={isDarkTheme}>
                  <Banner
                    isBannerDisplayed={isBannerDisplayed}
                    onClickedCloseIcon={this.onClickedCloseIcon}
                  />
                  <SearchBarIconContainer>
                    <SearchInputBox
                      type="search"
                      placeholder="Search"
                      onChange={this.onEnterSearchValue}
                      onKeyDown={this.onEnterSearchKey}
                      value={searchInput}
                      isDarkTheme={isDarkTheme}
                    />
                    <SearchButtonContainer
                      data-testid="searchButton"
                      type="button"
                      onClick={this.getHomeVideos}
                      isDarkTheme={isDarkTheme}
                    >
                      <SearchIcon isDarkTheme={isDarkTheme} />
                    </SearchButtonContainer>
                  </SearchBarIconContainer>
                  {this.renderHomeVideosView()}
                </BodyBannerContentContainer>
              </HomeBodyContainer>
            </HomeContainer>
          )
        }}
      </NxtWatchAppContext.Consumer>
    )
  }
}

export default Home
