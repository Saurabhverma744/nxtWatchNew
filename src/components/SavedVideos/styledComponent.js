import styled from 'styled-components'

export const SavedVideoContainer = styled.div`
  width: 100%;
`

export const BarContainer = styled.div`
  display: flex;
  background-color: ${props => (!props.isDark ? '#000' : '#d7dfe9')};
`
export const TrendingBar = styled.div`
  height: 120px;
  display: flex;
  align-items: center;
  background-color: ${props => (!props.isDark ? '#231f20' : '#ebebeb')};
  padding: 50px;
  width: 80vw;
  color: ${props => (props.isDark ? '#000' : '#fff')};
`

export const TrendingIconContainer = styled.div`
  border-radius: 50%;
  color: red;
  background-color: ${props => (!props.isDark ? '#000' : '#d7dfe9')};
  padding: 30px;
  margin-right: 20px;
`
export const TrendingText = styled.h1`
  font-weight: bold;
  font-size: 28px;
`

export const SavedAllVideosContainer = styled.div`
  background-color: ${props => (!props.isDark ? '#000' : '#d7dfe9')};
  margin-right: 20px;
  min-height: 100vh;
  width: 100%;
`
export const NotSavedContainer = styled.div`
  background-color: ${props => (!props.isDark ? '#000' : '#d7dfe9')};
  color: ${props => (props.isDark ? '#000' : '#d7dfe9')};
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  min-height: 90vh;
  width: 100%;
`
export const NotFoundSavedImg = styled.img`
  width: 500px;
  @media screen and (max-width: 568px) {
    width: 350px;
  }
`
export const NoSavedText = styled.h1`
  margin-top: 50px;
  font-weight: bold;
  font-size: 24px;
  padding-bottom: 6px;
  margin-bottom: 0px;
`
export const NoSavedTxt = styled.p`
  width: 400px;
  font-size: 18px;
  text-align: center;
`
export const MainContainer = styled.div`
  min-height: 100vh;
`
export const ShowSavedContainer = styled.li`
  display: flex;
  list-style-type: none;
  padding: 50px;
  padding-left: 80px;
  @media screen and (max-width: 768px) {
    font-size: 18px;
    padding: 30px;
  }
  @media screen and (max-width: 568px) {
    font-size: 18px;
    padding: 20px;
  }
`
export const ShowSavedImg = styled.img`
  width: 300px;
  @media screen and (max-width: 768px) {
    width: 200px;
    height: 50%;
  }
  @media screen and (max-width: 576px) {
    width: 150px;
  }
`
export const DescriptionContainer = styled.div`
  color: ${props => (!props.isDark ? '#fff' : '#000')};
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding-left: 30px;
  @media screen and (max-width: 576px) {
    font-size: 14px;
  }
`
export const Text = styled.p`
  font-weight: 400;
  font-size: 24px;
  text-align: start;
  @media screen and (max-width: 768px) {
    font-size: 18px;
  }
  @media screen and (max-width: 568px) {
    font-size: 15px;
  }
`
export const ViewCount = styled.p`
  font-weight: 400;
`
export const Channel = styled.p`
  margin-bottom: 0px;
  color: #606060;
  font-size: 18px;
  @media screen and (max-width: 576px) {
    font-size: 15px;
  }
`
export const ViewContainer = styled.div`
  display: flex;
  align-items: center;
  color: #606060;
  margin-top: 0px;
  font-size: 16px;
`

export const CardDate = styled.p`
  font-weight: 400;
  margin-left: 10px;
  margin-top: 0px;
  margin-bottom: 0px;
`
export const Dot = styled.p`
  font-weight: bold;
  margin-left: 20px;
  font-size: 30px;
  padding-bottom: 18px;
  margin-top: 0px;
  margin-bottom: 0px;
  @media screen and (max-width: 768px) {
    margin-left: 10px;
  }
  @media screen and (max-width: 568px) {
    margin-left: 4px;
  }
`
export const SavedButton = styled.button`
  border: none;
  background-color: transparent;
  display: flex;
  padding: 0px;
`

export const NotSavedUlContainer = styled.ul`
  background-color: ${props => (!props.isDark ? '#000' : '#d7dfe9')};
`
