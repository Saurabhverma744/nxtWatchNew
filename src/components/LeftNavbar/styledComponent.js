import styled from 'styled-components'

export const SideNavbar = styled.nav`
  padding-top: 20px;
  width: 310px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background-color: ${props => (!props.isDark ? '#181818' : '#ffffff')};
  color: ${props => (props.isDark ? '#181818' : '#ffffff')};

  @media (max-width: 576px) {
    display: none;
  }
`
export const UnorderedIconContainer = styled.ul`
  padding-left: 0px;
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
export const Text = styled.p`
  padding-left: 20px;
  font-weight: ${props => (props.isActive ? 'bold' : 400)};
`
export const ContactDetailsContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding-left: 20px;
  position: fixed;
  bottom: 0px;
  width: 280px;
  top: 70%;
  @media (max-width: 768px) {
    padding-left: 10px;
    width: 200px;
  }
  @media (max-width: 568px) {
    padding-left: 5px;
    width: 100px;
  }
`
export const Contact = styled.p`
  font-weight: bold;
  font-size: 20px;
`

export const IconContainer = styled.div`
  display: flex;
`

export const Icon = styled.img`
  height: 40px;
  width: 40px;
  margin-right: 12px;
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
