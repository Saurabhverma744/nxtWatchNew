import styled from 'styled-components'

export const VideoContainer = styled.div`
  display: flex;
`
export const VideoPlayerContainer = styled.div`
  padding: 10px;
`
export const Texting = styled.p`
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
`
export const Text = styled.p`
  font-weight: bold;
  font-size: 16px;
  padding-left: 5px;
`
export const ViewContainer = styled.div`
  display: flex;
  align-items: center;
  color: grey;
  margin-top: 0px;
`
export const ControlContainer = styled.div`
  display: flex;
  justify-content: space-between;
`
export const ThumbnailContainer = styled.div`
  display: flex;
`
export const Icon = styled.img`
  width: 40px;
  height: 40px;
  margin-top: 20px;
  margin-right: 10px;
`
export const DescriptionContainer = styled.div`
  color: ${props => (!props.isDark ? '#d7dfe9' : '#000')};
  @media screen and (max-width: 576px) {
    font-size: 14px;
  }
`
export const Channel = styled.p`
  color: grey;
  margin-bottom: 0px;
`
export const LikeDislikeContainer = styled.div`
  display: flex;
`
export const LikeButtonIcon = styled.button`
  background-color: transparent;
  border: none;
  margin-right: 10px;
  font-size: 16px;
  display: flex;
  align-items: center;
  font-weight: bold;
  color: ${props => {
    if (!props.isLiked) {
      return props.isDark ? '#0f0f0f' : '#64748b'
    }
    return '#2563eb'
  }};
`
export const VideoItemDetailsContainer = styled.div`
  width: 100%;
  background-color: ${props => (!props.isDark ? '#0f0f0f' : '#f9f9f9')};
  color: ${props => (!props.isDark ? '#0f0f0f' : '#f9f9f9')};
  padding: 10px;
`
export const DislikeButtonIcon = styled.button`
  background-color: transparent;
  border: none;
  margin-right: 10px;
  display: flex;
  align-items: center;
  font-size: 16px;
  font-weight: bold;
  color: ${props => {
    if (!props.isDisliked) {
      return props.isDark ? '#0f0f0f' : '#64748b'
    }
    return '#2563eb'
  }};
`
export const IsSavedButtonIcon = styled.button`
  background-color: transparent;
  display: flex;
  border: none;
  align-items: center;
  font-size: 16px;
  font-weight: bold;
  color: ${props => {
    if (!props.isSaved) {
      return props.isDark ? '#0f0f0f' : '#64748b'
    }
    return '#2563eb'
  }};
`
export const LineBreak = styled.hr`
  width: 100%;
  height: 2px;
`
export const NoSearchContainer = styled.div`
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  width: 100%;
  background-color: ${props => (!props.isDark ? '#0f0f0f' : '#ffffff')};
  color: ${props => (props.isDark ? '#181818' : '#ffffff')};
`
export const NoSearchImage = styled.img`
  width: 300px;
`
export const NoSearchText = styled.p`
  font-weight: bold;
  font-size: 25px;
`
export const NoneSearchText = styled.p`
  font-weight: bold;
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
  width: 100%;
`
