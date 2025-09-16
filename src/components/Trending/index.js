import {Component} from 'react'
import Cookies from 'js-cookie'
import {FaFire} from 'react-icons/fa'
import Loader from 'react-loader-spinner'
import {Redirect} from 'react-router-dom'

import Navbar from '../Navbar'
import LeftNavbar from '../LeftNavbar'
import TrendingItem from '../TrendingItem'
import ReactContext from '../../context/ReactContext'

import {
  TrendingBar,
  TrendingIconContainer,
  TrendingText,
  TrendingCardContainer,
  BarContainer,
  MainTrendingCard,
  UnorderedTrendingList,
  LoaderContainer,
  NoSearchContainer,
  NoSearchImage,
  NoSearchText,
  NoneSearchText,
  RetryBtnContainer,
  RetryBtn,
} from './styledComponent'

const apiStatusConstant = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  isLoading: 'IS_LOADING',
}

class Trending extends Component {
  state = {getTrendingData: [], apiStatus: apiStatusConstant.initial}

  componentDidMount() {
    this.showTrendingItems()
  }

  showTrendingItems = async () => {
    const url = 'https://apis.ccbp.in/videos/trending'
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        AUTHORIZATION: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      const updatedData = data.videos.map(each => ({
        channel: {
          name: each.channel.name,
          profileImageUrl: each.channel.profile_image_url,
        },
        id: each.id,
        publishedAt: each.published_at,
        thumbnailUrl: each.thumbnail_url,
        title: each.title,
        viewCount: each.view_count,
      }))
      this.setState({
        getTrendingData: updatedData,
        apiStatus: apiStatusConstant.success,
      })
    } else {
      this.setState({
        apiStatus: apiStatusConstant.failure,
      })
    }
  }

  showTrendingBar = isDark => (
    <TrendingBar isDark={isDark}>
      <TrendingIconContainer isDark={isDark}>
        <FaFire size={30} />
      </TrendingIconContainer>
      <TrendingText>Trending</TrendingText>
    </TrendingBar>
  )

  onClickRetryBtn = () => {
    this.showTrendingItems()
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
        <NoneSearchText>Please Try again.</NoneSearchText>
        <RetryBtnContainer>
          <RetryBtn type="button" onClick={this.onClickRetryBtn}>
            Retry
          </RetryBtn>
        </RetryBtnContainer>
      </NoSearchContainer>
    )
  }

  renderSuccessView = isDark => {
    const {getTrendingData} = this.state

    return (
      <MainTrendingCard isDark={isDark}>
        {this.showTrendingBar(isDark)}
        <UnorderedTrendingList>
          {getTrendingData.map(each => (
            <TrendingItem each={each} key={each.id} />
          ))}
        </UnorderedTrendingList>
      </MainTrendingCard>
    )
  }

  renderView = isDark => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstant.loading:
        return this.renderLoader(isDark)

      case apiStatusConstant.success:
        return this.renderSuccessView(isDark)

      case apiStatusConstant.failure:
        return this.renderFailureView(isDark)

      default:
        return null
    }
  }

  render() {
    return (
      <ReactContext.Consumer>
        {value => {
          const {isDark} = value
          const jwtToken = Cookies.get('jwt_token')
          if (jwtToken === undefined) {
            return <Redirect to="/login" />
          }
          return (
            <TrendingCardContainer isDark={isDark}>
              <Navbar />
              <BarContainer isDark={isDark}>
                <LeftNavbar />
                {this.renderView(isDark)}
              </BarContainer>
            </TrendingCardContainer>
          )
        }}
      </ReactContext.Consumer>
    )
  }
}

export default Trending
