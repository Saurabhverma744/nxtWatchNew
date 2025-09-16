import styled from 'styled-components'

export const TrendingBar = styled.div`
  height: 120px;
  display: flex;
  align-items: center;
  background-color: ${props => (!props.isDark ? '#231f20' : '#ebebeb')};
  padding: 50px;
  width: 100%;
  color: ${props => (props.isDark ? '#000' : '#fff')};
`

export const TrendingIconContainer = styled.div`
  border-radius: 50%;
  color: red;
  background-color: ${props => (!props.isDark ? '#000' : '#d7dfe9')};
  padding: 30px;
  margin-right: 20px;
`
export const TrendingText = styled.p`
  font-weight: bold;
  font-size: 28px;
`
export const TrendingCardContainer = styled.div`
  max-width: 100%;
  margin-right: 0px;
`
export const BarContainer = styled.div`
  display: flex;
  background-color: ${props => (!props.isDark ? '#000' : '#d7dfe9')};
`
export const MainTrendingCard = styled.div`
  background-color: ${props => (!props.isDark ? '#0f0f0f' : '#f9f9f9')};
`
export const UnorderedTrendingList = styled.ul`
  padding: 30px;
  @media screen and (max-width: 576px) {
    padding: 10px;
  }
`
export const LoaderContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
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
export const NoSearchText = styled.p`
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
