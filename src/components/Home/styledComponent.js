import styled from 'styled-components'

export const HomeContainer = styled.div`
  display: flex;
`

export const Text = styled.p`
  font-weight: 400;
  font-size: 22px;
`
export const CardContainer = styled.div`
  background-color: ${props => (!props.isDark ? '#181818' : '#f9f9f9')};
  width: 100%;
`
export const BannerContainer = styled.div`
  background-image: url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png');
  background-size: cover;
  min-height: 43vh;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  display: ${props => (!props.showBanner ? 'none' : '')};
`
export const ImageTextContainer = styled.div`
  font-weight: 400;
  padding-left: 30px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  align-self: center;
  width: 45%;
`
export const Button1 = styled.button`
  padding: 10px;
  font-weight: bold;
  background-color: transparent;
`

export const Image = styled.img`
  height: 50px;
`

export const Button2 = styled.button`
  padding: 10px;
  font-weight: bold;
  background-color: transparent;
  font-size: 22px;
  border: none;
  margin-right: 20px;
  margin-top: 20px;
`
export const InputContainer = styled.div`
  display: flex;
  align-items: center;
  border: 1.5px solid #cccccc;
  width: 500px;
  @media (max-width: 768px) {
    width: 400px;
  }

  @media (max-width: 576px) {
    width: 100%;
  }
  @media screen and (min-width: 768px) and (max-width: 992px) {
    width: 350px;
  }
`
export const Input = styled.input`
  font-weight: 400;
  padding: 10px;
  width: 100%;
  border: none;
  outline: none;
  font-size: 15px;
  background-color: transparent;
  color: ${props => (!props.isDark ? '#fff' : '#000')};
`
export const CricketItemContainer = styled.div`
  padding: 20px;
`
export const SearchButton = styled.button`
  font-weight: bold;
  background-color: transparent;
  font-size: 22px;
  padding: 8px 18px 8px 18px;
  border: none;
  background-color: ${props => (props.isDark ? '#d7dfe9' : '#424242')};
  border-left: 2px solid #cccccc;
`
export const UnOrderedList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  padding-left: 0px;
  width: 100%;
  @media (max-width: 768px) {
    display: flex;
    justify-content: center;
  }
`
export const NoSearchContainer = styled.div`
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  background-color: ${props => (!props.isDark ? '#0f0f0f' : '#ffffff')};
  color: ${props => (props.isDark ? '#181818' : '#ffffff')};
`
export const NoSearchImage = styled.img`
  width: 300px;
`
export const NoSearchText = styled.h1`
  font-weight: bold;
`
export const NoneSearchText = styled.p`
  font-weight: 400;
`
export const RetryBtnContainer = styled.div`
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  margin-top: 20px;
`
export const RetryBtn = styled.button`
  background-color: #3b82f6;
  border: none;
  padding: 10px 20px 10px 20px;
  border-radius: 8px;
  color: #fff;
`
export const LoaderContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`
