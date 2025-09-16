import {Component} from 'react'
import {Link} from 'react-router-dom'
import {MdHome} from 'react-icons/md'
import {FaFire} from 'react-icons/fa'
import {SiYoutubegaming} from 'react-icons/si'
import {RiPlayListAddFill} from 'react-icons/ri'
import ReactContext from '../../context/ReactContext'

import {
  SideNavbar,
  UnorderedIconContainer,
  List,
  Text,
  ContactDetailsContainer,
  Contact,
  Description,
  IconContainer,
  Icon,
  ButtonList,
} from './styledComponent'

class LeftNavbar extends Component {
  render() {
    return (
      <ReactContext.Consumer>
        {value => {
          const {isDark, activeTab} = value
          return (
            <SideNavbar isDark={isDark}>
              <UnorderedIconContainer>
                <Link to="/" style={{textDecoration: 'none'}}>
                  <List isDark={isDark}>
                    <ButtonList
                      onClick={() => value.changeTab('Home')}
                      isDark={isDark}
                    >
                      <MdHome
                        size={25}
                        color={activeTab === 'Home' ? 'red' : ''}
                      />
                      <Text isActive={activeTab === 'Home'}>Home</Text>
                    </ButtonList>
                  </List>
                </Link>
                <Link to="/trending" style={{textDecoration: 'none'}}>
                  <List isActive={activeTab === 'Trending'} isDark={isDark}>
                    <ButtonList
                      onClick={() => value.changeTab('Trending')}
                      isDark={isDark}
                    >
                      <FaFire
                        size={25}
                        color={activeTab === 'Trending' ? 'red' : ''}
                      />
                      <Text isActive={activeTab === 'Trending'}>Trending</Text>
                    </ButtonList>
                  </List>
                </Link>
                <Link to="/gaming" style={{textDecoration: 'none'}}>
                  <List isActive={activeTab === 'Gaming'} isDark={isDark}>
                    <ButtonList
                      onClick={() => value.changeTab('Gaming')}
                      isDark={isDark}
                    >
                      <SiYoutubegaming
                        size={25}
                        color={activeTab === 'Gaming' ? 'red' : ''}
                      />
                      <Text isActive={activeTab === 'Gaming'}>Gaming</Text>
                    </ButtonList>
                  </List>
                </Link>
                <Link to="/saved-videos" style={{textDecoration: 'none'}}>
                  <List isActive={activeTab === 'Saved'} isDark={isDark}>
                    <ButtonList
                      onClick={() => value.changeTab('Saved')}
                      isDark={isDark}
                    >
                      <RiPlayListAddFill
                        size={25}
                        color={activeTab === 'Saved' ? 'red' : ''}
                      />
                      <Text isActive={activeTab === 'Saved'}>Saved Videos</Text>
                    </ButtonList>
                  </List>
                </Link>
              </UnorderedIconContainer>
              <ContactDetailsContainer>
                <Contact>CONTACT US</Contact>
                <IconContainer data-testid="theme">
                  <Icon
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png "
                    alt="facebook logo"
                  />
                  <Icon
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png "
                    alt="twitter logo"
                  />
                  <Icon
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png "
                    alt="linked in logo"
                  />
                </IconContainer>
                <Description>
                  Enjoy! Now to see your channels and recommendations!
                </Description>
              </ContactDetailsContainer>
            </SideNavbar>
          )
        }}
      </ReactContext.Consumer>
    )
  }
}

export default LeftNavbar
