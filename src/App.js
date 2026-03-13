import {Component} from 'react'
import {Switch, Route, Redirect} from 'react-router-dom'

import NxtWatchAppContext from './context/NxtWatchAppContext'
import Login from './components/Login'
import Home from './components/Home'
import Trending from './components/Trending'
import Gaming from './components/Gaming'
import SavedVideos from './components/SavedVideos'
import VideoItemDetails from './components/VideoItemDetails'
import NotFound from './components/NotFound'

import ProtectedRoute from './components/ProtectedRoute'

import './App.css'

class App extends Component {
  state = {activeTabId: 'home', isDarkTheme: false, savedVideos: []}

  changeTabId = activeTabId => {
    this.setState({activeTabId})
  }

  changeTheme = () => {
    this.setState(prevState => ({isDarkTheme: !prevState.isDarkTheme}))
  }

  addOrRemoveSavedVideo = videoItemDetails => {
    const {savedVideos} = this.state

    const isVideoPresent = savedVideos.find(
      eachItem => eachItem.id === videoItemDetails.id,
    )

    if (isVideoPresent === undefined) {
      this.setState(prevState => ({
        savedVideos: [...prevState.savedVideos, videoItemDetails],
      }))
    } else {
      const updatedSavedVideos = savedVideos.filter(
        eachItem => eachItem.id !== videoItemDetails.id,
      )
      this.setState({savedVideos: updatedSavedVideos})
    }
  }

  render() {
    const {activeTabId, isDarkTheme, savedVideos} = this.state

    return (
      <NxtWatchAppContext.Provider
        value={{
          activeTabId,
          savedVideos,
          isDarkTheme,
          changeTabId: this.changeTabId,
          changeTheme: this.changeTheme,
          addOrRemoveSavedVideo: this.addOrRemoveSavedVideo,
        }}
      >
        <Switch>
          <Route exact path="/login" component={Login} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/trending" component={Trending} />
          <ProtectedRoute exact path="/gaming" component={Gaming} />
          <ProtectedRoute
            exact
            path="/videos/:video_id"
            component={VideoItemDetails}
          />
          <ProtectedRoute exact path="/saved-videos" component={SavedVideos} />
          <Route path="/not-found" component={NotFound} />
          <Redirect to="/not-found" />
        </Switch>
      </NxtWatchAppContext.Provider>
    )
  }
}

export default App
