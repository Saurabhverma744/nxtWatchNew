import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import ReactPlayer from 'react-player'
import Loader from 'react-loader-spinner'
import {AiOutlineLike, AiOutlineDislike} from 'react-icons/ai'
import {RiPlayListAddFill} from 'react-icons/ri'
import Navbar from '../Navbar'
import LeftNavbar from '../LeftNavbar'
import ReactContext from '../../context/ReactContext'

import {
  VideoContainer,
  VideoPlayerContainer,
  Texting,
  Text,
  ViewContainer,
  CardDate,
  Dot,
  ControlContainer,
  ThumbnailContainer,
  Icon,
  DescriptionContainer,
  Channel,
  LikeDislikeContainer,
  LikeButtonIcon,
  IsSavedButtonIcon,
  VideoItemDetailsContainer,
  DislikeButtonIcon,
  LineBreak,
  NoSearchContainer,
  NoSearchImage,
  NoSearchText,
  NoneSearchText,
  RetryBtnContainer,
  RetryBtn,
  LoaderContainer,
} from './styledComponent'

const apiStatusConstant = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  isLoading: 'IS_LOADING',
}

class VideoItemDetails extends Component {
  state = {
    getData: {},
    apiStatus: apiStatusConstant.initial,
    isLiked: false,
    isDisliked: false,
    isSaved: false,
  }

  componentDidMount() {
    this.getVideoData()
  }

  getVideoData = async () => {
    this.setState({apiStatus: apiStatusConstant.isLoading})

    const {match} = this.props
    const {params} = match
    const {id} = params
    const url = `https://apis.ccbp.in/videos/${id}`
    const jwtToken = Cookies.get('jwt_token')
    const option = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(url, option)
    const data = await response.json()

    if (response.ok) {
      const updatedData = {
        channel: {
          name: data.video_details.channel.name,
          profileImageUrl: data.video_details.channel.profile_image_url,
          subscriberCount: data.video_details.channel.subscriber_count,
        },
        id: data.video_details.id,
        publishedAt: data.video_details.published_at,
        thumbnailUrl: data.video_details.thumbnail_url,
        title: data.video_details.title,
        viewCount: data.video_details.view_count,
        description: data.video_details.description,
        videoUrl: data.video_details.video_url,
      }
      this.setState({
        getData: updatedData,
        apiStatus: apiStatusConstant.success,
      })
    } else {
      this.setState({
        apiStatus: apiStatusConstant.failure,
      })
    }
  }

  onClickLike = () => {
    const {isDisliked} = this.state
    if (isDisliked) {
      this.setState(prevState => ({
        isLiked: !prevState.isLiked,
        isDisliked: false,
      }))
    } else {
      this.setState(prevState => ({
        isLiked: !prevState.isLiked,
      }))
    }
  }

  onClickDislike = () => {
    const {isLiked} = this.state
    if (isLiked) {
      this.setState(prevState => ({
        isDisliked: !prevState.isDisliked,
        isLiked: false,
      }))
    } else {
      this.setState(prevState => ({
        isDisliked: !prevState.isDisliked,
      }))
    }
  }

  onClickSave = addToSavedVideos => {
    const {getData} = this.state
    this.setState(
      prevState => ({
        isSaved: !prevState.isSaved,
      }),
      () => addToSavedVideos(getData),
    )
  }

  onClickRetryBtn = () => {
    this.getVideoData()
  }

  renderFailureView = isDark => {
    const lightDarkImg = isDark
      ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
      : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
    return (
      <NoSearchContainer isDark={isDark}>
        <NoSearchImage alt="no videos" src={lightDarkImg} />
        <NoSearchText>Oops! Something Went Wrong</NoSearchText>
        <NoneSearchText>
          We are having some trouble to complete your request.
        </NoneSearchText>
        <NoneSearchText>Please try again.</NoneSearchText>
        <RetryBtnContainer>
          <RetryBtn type="button" onClick={this.onClickRetryBtn}>
            Retry
          </RetryBtn>
        </RetryBtnContainer>
      </NoSearchContainer>
    )
  }

  renderLoader = isDark => (
    <LoaderContainer data-testid="loader">
      <Loader
        type="ThreeDots"
        color={!isDark ? '#3b82f6' : '#000'}
        height="50"
        width="50"
      />
    </LoaderContainer>
  )

  renderSuccessView = (isDark, addToSavedVideos) => {
    const {getData, isLiked, isDisliked, isSaved} = this.state
    const {
      title,
      viewCount,
      publishedAt,
      channel = {},
      videoUrl,
      description,
    } = getData
    const {name, profileImageUrl, subscriberCount} = channel
    const postYear = new Date(publishedAt)
    const currentYear = new Date()
    const date = currentYear.getFullYear() - postYear.getFullYear()

    return (
      <VideoItemDetailsContainer isDark={isDark}>
        <VideoPlayerContainer>
          <ReactPlayer url={videoUrl} controls width="1000px" />
          <Texting>{title}</Texting>
          <ControlContainer>
            <ViewContainer>
              <Text>{viewCount} views</Text>
              <Dot>.</Dot>
              <CardDate>{date} years ago</CardDate>
            </ViewContainer>
            <LikeDislikeContainer>
              <LikeButtonIcon
                type="button"
                onClick={this.onClickLike}
                isDark={isDark}
                isLiked={isLiked}
              >
                <AiOutlineLike size={22} />
                Like
              </LikeButtonIcon>
              <DislikeButtonIcon
                type="button"
                onClick={this.onClickDislike}
                isDark={isDark}
                isDisliked={isDisliked}
              >
                <AiOutlineDislike size={20} />
                Dislike
              </DislikeButtonIcon>
              <IsSavedButtonIcon
                type="button"
                isSaved={isSaved}
                isDark={isDark}
                onClick={() => this.onClickSave(addToSavedVideos)}
              >
                <RiPlayListAddFill size={20} />
                {isSaved ? 'Saved' : 'Save'}
              </IsSavedButtonIcon>
            </LikeDislikeContainer>
          </ControlContainer>
          <LineBreak />
          <ThumbnailContainer>
            <Icon src={profileImageUrl} alt="channel logo" />
            <DescriptionContainer isDark={isDark}>
              <Text>{name}</Text>
              <Channel>{subscriberCount} subscribers</Channel>
              <Texting>{description}</Texting>
            </DescriptionContainer>
          </ThumbnailContainer>
        </VideoPlayerContainer>
      </VideoItemDetailsContainer>
    )
  }

  render() {
    return (
      <ReactContext.Consumer>
        {value => {
          const {isDark, addToSavedVideos} = value
          const {apiStatus} = this.state
          const jwtToken = Cookies.get('jwt_token')
          if (jwtToken === undefined) {
            return <Redirect to="/login" />
          }

          let content
          switch (apiStatus) {
            case apiStatusConstant.isLoading:
              content = this.renderLoader(isDark)
              break
            case apiStatusConstant.failure:
              content = this.renderFailureView(isDark)
              break
            case apiStatusConstant.success:
              content = this.renderSuccessView(isDark, addToSavedVideos)
              break
            default:
              content = null
          }

          return (
            <div>
              <Navbar />
              <VideoContainer>
                <LeftNavbar />
                {content}
              </VideoContainer>
            </div>
          )
        }}
      </ReactContext.Consumer>
    )
  }
}

export default VideoItemDetails
