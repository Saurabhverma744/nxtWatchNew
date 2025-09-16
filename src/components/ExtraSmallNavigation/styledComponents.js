import styled from 'styled-components'

export const SideNavbar = styled.nav`
  background-color: ${props => (!props.isDark ? '#181818' : '#ffffff')};
  color: ${props => (props.isDark ? '#181818' : '#ffffff')};
  @media (min-width: 576px) {
    display: none;
  }
`
export const UnorderedIconContainer = styled.ul`
  padding-left: 0px;
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  flex-direction: column;
  background-color: ${props => (!props.isDark ? '#424242' : '#d7dfe9')};
`
export const List = styled.li`
  list-style-type: none;
  display: flex;
  align-items: center;
  margin-bottom: 8px;
  padding: 0px 20px 0px 20px;
  background-color: ${props => {
    if (props.isActive) {
      return !props.isDark ? '#424242' : '#d7dfe9'
    }
    return 'transparent'
  }};
`

export const Description = styled.p`
  font-weight: bold;
  font-size: 18px;
`

export const ButtonList = styled.button`
  font-weight: bold;
  font-size: 18px;
  background-color: transparent;
  border: none;
  display: flex;
  align-items: center;
  width: 100%;
  color: ${props => (!props.isDark ? '#ffffff' : '#000000')};
`
export const IconBtn = styled.button`
  border: none;
  background-color: transparent;
  margin-left: 10px;
  @media screen and (min-width: 576px) {
    height: 25px;
    display: none;
  }
`
export const ProfileImg = styled.img`
  height: 35px;
  margin-left: 20px;
  @media screen and (max-width: 576px) {
    height: 25px;
    display: none;
  }
`
