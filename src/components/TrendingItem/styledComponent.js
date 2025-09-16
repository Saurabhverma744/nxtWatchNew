import styled from 'styled-components'

export const TrendingList = styled.li`
  list-style-type: none;
  display: flex;
  margin-bottom: 30px;
  margin-left: 20px;
`
export const TrendingImage = styled.img`
  width: 400px;
  margin-right: 20px;
  @media screen and (max-width: 768px) {
    width: 300px;
    height: 180px;
  }
  @media screen and (max-width: 568px) {
    width: 200px;
    height: 100px;
  }
`

export const TextContainer = styled.div`
  color: ${props => (props.isDark ? '#000' : '#fff')};
  text-align: start;
`

export const TrendingHeading = styled.p`
  font-size: 18px;
`
export const TrendingChannel = styled.p`
  font-size: 15px;
`
export const ViewContainer = styled.div`
  display: flex;
  align-items: center;
  color: ${props => (!props.isDark ? '#d7dfe9' : 'grey')};
  font-weight: bold;
  margin-top: 0px;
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
  color: grey;
`
export const Text = styled.p`
  font-weight: 400;
`

export const TrendingButton = styled.button`
  background-color: transparent;
  border: none;
  display: flex;
  padding: 0px;
  margin: 0px;
`
