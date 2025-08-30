import React from 'react';
import './Header.css';
import CTA from './CTA';
import HeaderSocials from './HeaderSocials';
import { BsPatchCheckFill } from 'react-icons/bs';
//import ME from '../../images/images/weddingpropic03.jpg';

const Header = () => {
  
  return (
    <header>
      <div className="container header__container">
        <h1 className="myname">Zithande Manicure</h1>
        <h3 className="text-light">by Latoya Mbalentle Apleni</h3>
        <CTA />
        <HeaderSocials />
        <div className="profession">
          <h4>
            Certified Nail Tech
          </h4>
          <BsPatchCheckFill className="header__proffession-icon" />
        </div>
      </div>
    </header>
  )
}

export default Header