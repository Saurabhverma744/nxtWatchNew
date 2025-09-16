import styled from 'styled-components'

export const HomeList = styled.li`
  list-style-type: none;
  width: 300px;
  margin: 15px;
  @media screen and (max-width: 768px) {
    width: 200px;
  }
  @media screen and (max-width: 576px) {
    width: 150px;
  }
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
  color: ${props => (!props.isDark ? '#d7dfe9' : '#424242')};
  @media screen and (max-width: 576px) {
    font-size: 14px;
  }
`
export const Text = styled.p`
  font-weight: 400;
`
export const Channel = styled.p`
  color: grey;
  margin-bottom: 0px;
`
export const ViewContainer = styled.div`
  display: flex;
  align-items: center;
  color: grey;
  margin-top: 0px;
`
export const Image = styled.img`
  width: 310px;
  @media screen and (max-width: 768px) {
    width: 200px;
  }
  @media screen and (max-width: 576px) {
    width: 150px;
  }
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
export const HomeCardButton = styled.button`
  background-color: transparent;
  border: none;
  text-align: left;
  font-size: 16px;
  font-weight: 400;
`
