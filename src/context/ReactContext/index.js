import React from 'react'

const ReactContext = React.createContext({
  isDark: false,
  changeBackground: () => {},
  addToSavedVideos: () => {},
  savedVideos: [],
  changeTab: () => {},
  activeTab: 'Home',
})

export default ReactContext
