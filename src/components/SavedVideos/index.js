import {FaFire} from 'react-icons/fa'
import {withRouter, Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import Navbar from '../Navbar'
import LeftNavbar from '../LeftNavbar'
import ReactContext from '../../context/ReactContext'

import {
  SavedVideoContainer,
  BarContainer,
  TrendingBar,
  TrendingIconContainer,
  TrendingText,
  NotSavedContainer,
  NotFoundSavedImg,
  NoSavedText,
  NoSavedTxt,
  SavedAllVideosContainer,
  MainContainer,
  ShowSavedContainer,
  ShowSavedImg,
  DescriptionContainer,
  Text,
  ViewContainer,
  Channel,
  CardDate,
  Dot,
  ViewCount,
  SavedButton,
  NotSavedUlContainer,
} from './styledComponent'

const SavedVideos = props => (
  <ReactContext.Consumer>
    {value => {
      const {isDark, savedVideos} = value
      const {history} = props

      const getDate = each => {
        const {publishedAt} = each
        const postYear = new Date(publishedAt)
        const currentYear = new Date()
        const date = currentYear.getFullYear() - postYear.getFullYear()
        return date
      }
      const onClickHomeCardBtn = id => {
        history.push(`/videos/${id}`)
      }
      const jwtToken = Cookies.get('jwt_token')
      if (jwtToken === undefined) {
        return <Redirect to="/login" />
      }

      return (
        <SavedVideoContainer isDark={isDark}>
          <Navbar />
          <BarContainer isDark={isDark}>
            <LeftNavbar />
            <MainContainer>
              <TrendingBar isDark={isDark}>
                <TrendingIconContainer isDark={isDark}>
                  <FaFire size={30} />
                </TrendingIconContainer>
                <TrendingText>Saved Videos</TrendingText>
              </TrendingBar>
              <SavedAllVideosContainer isDark={isDark}>
                {savedVideos.length === 0 ? (
                  <NotSavedContainer isDark={isDark}>
                    <NotFoundSavedImg
                      alt="no saved videos"
                      src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
                    />
                    <NoSavedText>No saved videos found</NoSavedText>
                    <NoSavedTxt>
                      Save your videos by clicking a button
                    </NoSavedTxt>
                  </NotSavedContainer>
                ) : (
                  <NotSavedUlContainer isDark={isDark}>
                    {savedVideos.map(each => (
                      <ShowSavedContainer key={each.id}>
                        <SavedButton
                          type="button"
                          onClick={() => onClickHomeCardBtn(each.id)}
                        >
                          <ShowSavedImg
                            src={each.thumbnailUrl}
                            alt="video thumbnail"
                          />
                          <DescriptionContainer isDark={isDark}>
                            <Text>{each.title}</Text>
                            <Channel>{each.channel.name}</Channel>
                            <ViewContainer>
                              <ViewCount>{each.viewCount} views</ViewCount>
                              <Dot>.</Dot>
                              <CardDate> {getDate(each)} years ago</CardDate>
                            </ViewContainer>
                          </DescriptionContainer>
                        </SavedButton>
                      </ShowSavedContainer>
                    ))}
                  </NotSavedUlContainer>
                )}
              </SavedAllVideosContainer>
            </MainContainer>
          </BarContainer>
        </SavedVideoContainer>
      )
    }}
  </ReactContext.Consumer>
)

export default withRouter(SavedVideos)
