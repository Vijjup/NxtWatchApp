import React from 'react'

const NxtWatchAppContext = React.createContext({
  isDarkTheme: false,
  changeTheme: () => {},
  activeTabId: 'home',
  changeTabId: () => {},
  savedVideos: [],
  addOrRemoveSavedVideo: () => {},
})

export default NxtWatchAppContext
