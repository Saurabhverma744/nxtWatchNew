import {withRouter} from 'react-router-dom'
import ReactContext from '../../context/ReactContext'

import {
  GamingList,
  GamingButton,
  GamingImage,
  GamingTitle,
  GamingViewCount,
} from './styledComponents'

const GamingItem = props => {
  const {each, history} = props
  const {id, title, viewCount, thumbnailUrl} = each
  const onClickGaming = () => {
    history.push(`./videos/${id}`)
  }

  return (
    <ReactContext.Consumer>
      {value => {
        const {isDark} = value
        return (
          <GamingList isDark={isDark}>
            <GamingButton isDark={isDark} onClick={onClickGaming}>
              <GamingImage src={thumbnailUrl} alt="video thumbnail" />
              <GamingTitle>{title}</GamingTitle>
              <GamingViewCount isDark={isDark}>
                {viewCount} Watching Worldwide
              </GamingViewCount>
            </GamingButton>
          </GamingList>
        )
      }}
    </ReactContext.Consumer>
  )
}

export default withRouter(GamingItem)
