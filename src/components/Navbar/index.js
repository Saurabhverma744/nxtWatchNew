import {Link, withRouter} from 'react-router-dom'
import {FaMoon} from 'react-icons/fa'
import {FiSun} from 'react-icons/fi'

import PopupDesign from '../PopupDesign'
import ExtraSmallNavigation from '../ExtraSmallNavigation'

import {
  NavbarContainer,
  Image,
  ProfileContainer,
  DayNightBtn,
  ProfileImg,
} from './styledComponent'
import ReactContext from '../../context/ReactContext'

const Navbar = () => (
  <ReactContext.Consumer>
    {value => {
      if (!value) return null

      const {isDark, toggleTheme} = value

      const imageUrl = isDark
        ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'

      const toggleBtn = () => {
        toggleTheme()
      }

      return (
        <NavbarContainer isDark={isDark}>
          <Link to="/">
            <Image src={imageUrl} alt="website logo" />
          </Link>
          <ProfileContainer>
            <DayNightBtn
              onClick={toggleBtn}
              isDark={isDark}
              data-testid="theme"
            >
              {!isDark ? <FiSun size={30} /> : <FaMoon size={30} />}
            </DayNightBtn>
            <ProfileImg
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
              alt="profile"
            />
            <ExtraSmallNavigation />
            <PopupDesign />
          </ProfileContainer>
        </NavbarContainer>
      )
    }}
  </ReactContext.Consumer>
)

export default withRouter(Navbar)
