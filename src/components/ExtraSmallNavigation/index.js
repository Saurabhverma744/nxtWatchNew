import {Component} from 'react'
import {Link, withRouter} from 'react-router-dom'
import Popup from 'reactjs-popup'
import {MdHome} from 'react-icons/md'
import {FaFire, FaBars} from 'react-icons/fa'
import {SiYoutubegaming} from 'react-icons/si'
import {RiPlayListAddFill} from 'react-icons/ri'
import ReactContext from '../../context/ReactContext'

import {
  SideNavbar,
  UnorderedIconContainer,
  List,
  ButtonList,
  IconBtn,
} from './styledComponents'

class ExtraSmallNavigation extends Component {
  render() {
    return (
      <ReactContext.Consumer>
        {value => {
          const {isDark, activeTab} = value
          return (
            <SideNavbar isDark={isDark}>
              <Popup
                position="bottom right"
                trigger={
                  <IconBtn>
                    <FaBars size={30} color={!isDark ? '#fff' : '#000'} />
                  </IconBtn>
                }
              >
                <UnorderedIconContainer isDark={isDark}>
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
                      </ButtonList>
                    </List>
                  </Link>
                </UnorderedIconContainer>
              </Popup>
            </SideNavbar>
          )
        }}
      </ReactContext.Consumer>
    )
  }
}

export default withRouter(ExtraSmallNavigation)
