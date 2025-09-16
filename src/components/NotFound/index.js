import ReactContext from '../../context/ReactContext'
import Navbar from '../Navbar'
import LeftNavbar from '../LeftNavbar'
import {
  NoSearchContainer,
  NoSearchImage,
  NoSearchText,
  NoneSearchText,
  NotFoundContainer,
} from './styledComponent'

const NotFound = () => (
  <ReactContext.Consumer>
    {value => {
      const {isDark} = value
      const image = isDark
        ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png'
      return (
        <>
          <Navbar />
          <NotFoundContainer>
            <LeftNavbar />
            <NoSearchContainer isDark={isDark}>
              <NoSearchImage alt="not found" src={image} />
              <NoSearchText>Page Not Found</NoSearchText>
              <NoneSearchText>
                We are sorry, the page you requested could not be found.
              </NoneSearchText>
            </NoSearchContainer>
          </NotFoundContainer>
        </>
      )
    }}
  </ReactContext.Consumer>
)

export default NotFound
