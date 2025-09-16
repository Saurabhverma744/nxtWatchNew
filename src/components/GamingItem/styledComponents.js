import styled from 'styled-components'

export const GamingList = styled.li`
  list-style-type: none;
  margin-bottom: 30px;
  color: ${props => (props.isDark ? '#000' : '#fff')};
  @media screen and (max-width: 568px) {
    display: flex;
    justify-content: center;
    flex-direction: column;
    align-items: center;
  }
`
export const GamingImage = styled.img`
  width: 300px;
  margin-right: 20px;
  @media screen and (max-width: 768px) {
    width: 200px;
    height: 180px;
  }
`

export const GamingTitle = styled.p`
  font-size: 18px;
`
export const GamingViewCount = styled.p`
  font-size: 16px;
  color: ${props => (props.isDark ? '#181818' : '#616e7c')};
`
export const GamingButton = styled.button`
  background-color: transparent;
  border: none;
  padding: 0px;
  margin: 0px;
  text-align: start;
  color: ${props => (props.isDark ? '#000' : '#fff')};
`
