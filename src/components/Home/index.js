import {Component} from 'react'

import {FaSearch} from 'react-icons/fa'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'

import Navbar from '../Navbar'
import LeftNavbar from '../LeftNavbar'
import HomeItem from '../HomeItem'
import ReactContext from '../../context/ReactContext'

import {
  HomeContainer,
  BannerContainer,
  CardContainer,
  ImageTextContainer,
  Image,
  Text,
  Button1,
  Button2,
  InputContainer,
  Input,
  CricketItemContainer,
  SearchButton,
  UnOrderedList,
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

class Home extends Component {
  state = {
    showBanner: true,
    searchInput: '',
    getData: [],
    apiStatus: apiStatusConstant.initial,
  }

  componentDidMount() {
    this.showCricketMatches()
  }

  showCricketMatches = async () => {
    const {searchInput} = this.state
    const url = `https://apis.ccbp.in/videos/all?search=${searchInput}`
    const jwtToken = Cookies.get('jwt_token')
    const option = {
      method: 'GET',
      headers: {
        AUTHORIZATION: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(url, option)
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
        getData: updatedData,
        apiStatus: apiStatusConstant.success,
      })
    } else {
      this.setState({
        apiStatus: apiStatusConstant.failure,
      })
    }
  }

  onHideBanner = () => {
    this.setState({
      showBanner: false,
    })
  }

  renderCard = () => {
    const {showBanner} = this.state

    return (
      <BannerContainer showBanner={showBanner} data-testid="banner">
        <ImageTextContainer>
          <Image
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
            alt="nxt watch logo"
          />
          <Text>Buy Nxt Watch Premium prepaid plans with UPI</Text>
          <Button1 type="button">GET IT NOW</Button1>
        </ImageTextContainer>
        <Button2 type="button" onClick={this.onHideBanner} data-testid="close">
          X
        </Button2>
      </BannerContainer>
    )
  }

  onChangeInput = event => {
    this.setState({
      searchInput: event.target.value,
    })
  }

  onClickRetryBtn = () => {
    this.showCricketMatches()
  }

  onClickSearchButton = () => {
    this.showCricketMatches()
    this.setState({
      searchInput: '',
    })
  }

  renderInput = isDark => {
    const {searchInput} = this.state
    return (
      <InputContainer>
        <Input
          type="search"
          placeholder="Search"
          isDark={isDark}
          onChange={this.onChangeInput}
          value={searchInput}
        />
        <SearchButton
          isDark={isDark}
          onClick={this.onClickSearchButton}
          data-testid="searchButton"
        >
          <FaSearch color={isDark ? '#000' : '#fff'} />
        </SearchButton>
      </InputContainer>
    )
  }

  renderCricketCard = isDark => {
    const {getData} = this.state

    return (
      <UnOrderedList isDark={isDark}>
        {getData.map(each => (
          <HomeItem key={each.id} each={each} />
        ))}
      </UnOrderedList>
    )
  }

  renderNotFoundItem = isDark => (
    <NoSearchContainer isDark={isDark}>
      <NoSearchImage
        alt="no videos"
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
      />
      <NoSearchText>No Search results found</NoSearchText>
      <NoneSearchText>
        Try different key words or remove search filter
      </NoneSearchText>
      <RetryBtnContainer>
        <RetryBtn type="button" onClick={this.onClickRetryBtn}>
          Retry
        </RetryBtn>
      </RetryBtnContainer>
    </NoSearchContainer>
  )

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
        <NoSearchImage alt="failure view" src={lightDarkImg} />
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

  renderHomeSection = isDark => {
    const {getData} = this.state
    return (
      <CardContainer isDark={isDark}>
        {this.renderCard()}
        <CricketItemContainer>
          {this.renderInput(isDark)}
          {getData.length > 0
            ? this.renderCricketCard()
            : this.renderNotFoundItem(isDark)}
        </CricketItemContainer>
      </CardContainer>
    )
  }

  renderCardView = isDark => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstant.success:
        return this.renderHomeSection(isDark)
      case apiStatusConstant.failure:
        return this.renderFailureView()
      case apiStatusConstant.isLoading:
        return this.renderLoader()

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
            <>
              <Navbar />
              <HomeContainer>
                <LeftNavbar />
                <CardContainer isDark={isDark} data-testid="home">
                  {this.renderCardView(isDark)}
                </CardContainer>
              </HomeContainer>
            </>
          )
        }}
      </ReactContext.Consumer>
    )
  }
}

export default Home
