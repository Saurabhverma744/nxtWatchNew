import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'
import {
  Image,
  FormContainer,
  LoginContainer,
  Label,
  Input,
  MainContainer,
  CheckboxContainer,
  Checkbox,
  Error,
  Button,
} from './styledComponent'
import ReactContext from '../../context/ReactContext'

class Login extends Component {
  state = {
    username: '',
    password: '',
    isChecked: false,
    errorMsg: '',
    isError: false,
  }

  onChangeUsername = event => {
    this.setState({
      username: event.target.value,
    })
  }

  onChangePassword = event => {
    this.setState({
      password: event.target.value,
    })
  }

  onClickChecked = event => {
    this.setState({
      isChecked: event.target.checked,
    })
  }

  renderSuccessView = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {expires: 30, path: '/'})
    history.replace('/')
  }

  renderFailureView = err => {
    this.setState({
      errorMsg: err,
      isError: true,
    })
  }

  onSubmitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      this.renderSuccessView(data.jwt_token)
    } else {
      this.renderFailureView(data.error_msg)
    }
  }

  render() {
    return (
      <ReactContext.Consumer>
        {value => {
          const {isDark} = value
          const {username, password, isChecked, errorMsg, isError} = this.state
          const imageUrl = isDark
            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
          const jwtToken = Cookies.get('jwt_token')
          if (jwtToken !== undefined) {
            return <Redirect to="/" />
          }

          return (
            <MainContainer isDark={isDark}>
              <LoginContainer isDark={isDark}>
                <Image src={imageUrl} alt="website logo" />
                <FormContainer onSubmit={this.onSubmitForm}>
                  <Label htmlFor="username" isDark={isDark}>
                    USERNAME
                  </Label>
                  <Input
                    id="username"
                    isDark={isDark}
                    placeholder="Username"
                    value={username}
                    type="text"
                    onChange={this.onChangeUsername}
                  />
                  <Label htmlFor="password" isDark={isDark}>
                    PASSWORD
                  </Label>
                  <Input
                    id="password"
                    value={password}
                    placeholder="Password"
                    type={isChecked ? 'text' : 'password'}
                    isDark={isDark}
                    onChange={this.onChangePassword}
                  />
                  <CheckboxContainer>
                    <Checkbox
                      type="checkbox"
                      id="checkbox"
                      value={isChecked}
                      onClick={this.onClickChecked}
                    />
                    <Label htmlFor="checkbox" isDark={isDark}>
                      Show Password
                    </Label>
                  </CheckboxContainer>
                  <Button type="submit" isDark={isDark}>
                    Login
                  </Button>

                  {isError && <Error>*{errorMsg}</Error>}
                </FormContainer>
              </LoginContainer>
            </MainContainer>
          )
        }}
      </ReactContext.Consumer>
    )
  }
}

export default Login
