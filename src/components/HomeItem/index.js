import {withRouter} from 'react-router-dom'
import {
  HomeList,
  Image,
  ThumbnailContainer,
  Icon,
  DescriptionContainer,
  Text,
  ViewContainer,
  Channel,
  CardDate,
  Dot,
  HomeCardButton,
} from './styledComponent'
import ReactContext from '../../context/ReactContext'

const HomeItem = props => (
  <ReactContext.Consumer>
    {value => {
      const {isDark} = value
      const {each, history} = props
      const {id, title, thumbnailUrl, viewCount, publishedAt, channel} = each
      const {name, profileImageUrl} = channel
      const postYear = new Date(publishedAt)
      const currentYear = new Date()
      const date = currentYear.getFullYear() - postYear.getFullYear()
      const onClickHomeCardBtn = () => {
        history.push(`./videos/${id}`)
      }

      return (
        <HomeList>
          <HomeCardButton type="button" onClick={onClickHomeCardBtn}>
            <Image src={thumbnailUrl} alt="video thumbnail" />
            <ThumbnailContainer>
              <Icon src={profileImageUrl} alt="channel logo" />
              <DescriptionContainer isDark={isDark}>
                <Text>{title}</Text>
                <Channel>{name}</Channel>
                <ViewContainer>
                  <Text>{viewCount} views</Text>
                  <Dot>.</Dot>
                  <CardDate> {date} years ago</CardDate>
                </ViewContainer>
              </DescriptionContainer>
            </ThumbnailContainer>
          </HomeCardButton>
        </HomeList>
      )
    }}
  </ReactContext.Consumer>
)

export default withRouter(HomeItem)
