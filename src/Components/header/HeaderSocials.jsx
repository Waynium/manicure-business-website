import React from 'react'
import {FiFacebook, FiLinkedin} from 'react-icons/fi'
import {FiInstagram} from 'react-icons/fi'

const HeaderSocials = () => {

  return (
    <div className="header__socials">
        <a href="https://www.facebook.com" target="_blank"><FiFacebook /></a>
        <a href="https://www.instagram.com" target="_blank"><FiInstagram /></a>
    </div>
  )
}

export default HeaderSocials