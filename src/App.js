import {Component} from 'react'
import {Route, Switch, Redirect} from 'react-router-dom'
import Login from './components/Login'
import Home from './components/Home'
import Trending from './components/Trending'
import ReactContext from './context/ReactContext'
import SavedVideos from './components/SavedVideos'
import Gaming from './components/Gaming'
import NotFound from './components/NotFound'
import VideoItemDetails from './components/VideoItemDetails'

import './App.css'

class App extends Component {
  state = {isDark: true, savedVideos: [], activeTab: 'Home'}

  changeBackground = () => {
    this.setState(prevState => ({isDark: !prevState.isDark}))
  }

  addToSavedVideos = video => {
    this.setState(prevState => {
      const alreadySaved = prevState.savedVideos.some(
        each => each.id === video.id,
      )
      if (alreadySaved) {
        return {
          savedVideos: prevState.savedVideos.filter(
            each => each.id !== video.id,
          ),
        }
      }
      return {savedVideos: [...prevState.savedVideos, video]}
    })
  }

  changeTab = tab => {
    this.setState({
      activeTab: tab,
    })
  }

  render() {
    const {isDark, savedVideos, activeTab} = this.state
    return (
      <ReactContext.Provider
        value={{
          isDark,
          toggleTheme: this.changeBackground,
          savedVideos,
          addToSavedVideos: this.addToSavedVideos,
          changeTab: this.changeTab,
          activeTab,
        }}
      >
        <div>
          <Switch>
            <Route exact path="/" component={Home} />
            <Route exact path="/login" component={Login} />
            <Route exact path="/trending" component={Trending} />
            <Route exact path="/gaming" component={Gaming} />
            <Route exact path="/saved-videos" component={SavedVideos} />
            <Route exact path="/videos/:id" component={VideoItemDetails} />
            <Route path="/not-found" component={NotFound} />
            <Redirect to="not-found" />
          </Switch>
        </div>
      </ReactContext.Provider>
    )
  }
}

export default App
