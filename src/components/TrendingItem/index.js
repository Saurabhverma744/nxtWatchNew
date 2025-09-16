import {withRouter} from 'react-router-dom'
import ReactContext from '../../context/ReactContext'

import {
  TrendingList,
  Text,
  Dot,
  CardDate,
  TrendingImage,
  TextContainer,
  TrendingHeading,
  TrendingChannel,
  ViewContainer,
  TrendingButton,
} from './styledComponent'

const TrendingItem = props => (
  <ReactContext.Consumer>
    {value => {
      const {isDark} = value
      const {each, history} = props
      const {id, title, thumbnailUrl, viewCount, publishedAt, channel} = each
      const {name} = channel
      const postYear = new Date(publishedAt)
      const currentYear = new Date()
      const date = currentYear.getFullYear() - postYear.getFullYear()
      const onClickHomeCardBtn = () => {
        history.push(`./videos/${id}`)
      }

      return (
        <TrendingList>
          <TrendingButton onClick={onClickHomeCardBtn}>
            <TrendingImage src={thumbnailUrl} alt="video thumbnail" />
            <TextContainer isDark={isDark}>
              <TrendingHeading>{title}</TrendingHeading>
              <TrendingChannel>{name}</TrendingChannel>
              <ViewContainer isDark={isDark}>
                <Text>{viewCount} views</Text>
                <Dot>.</Dot>
                <CardDate> {date} years ago</CardDate>
              </ViewContainer>
            </TextContainer>
          </TrendingButton>
        </TrendingList>
      )
    }}
  </ReactContext.Consumer>
)

export default withRouter(TrendingItem)
