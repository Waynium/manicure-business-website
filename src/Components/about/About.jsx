import React from 'react'
import './About.css'
/*import ME from '../../images/images/stellies2.jpg'*/
import mbali from '../../images/images/mbali.jpg'
import {IoIosChatbubbles} from 'react-icons/io'
import {GiSoccerBall} from 'react-icons/gi'
//import {VscFolderLibrary} from 'react-icons/vsc'

const About = () => {
  return (
    <section id="about">
      <h5>Get to know me</h5>
      <h2>About Me</h2>

      <div className="container about__container">
        <div className="about__me">
          <div className="about__me-image">
            <img src={mbali} alt="About Image" />
          </div>
        </div>
        <div className="about__content"> 

          <div className="about__cards">
            
            <article className="about__card">
              <IoIosChatbubbles className="about__icon"/>
              <h4>Bio</h4>
              <p>
                I'm a young Black entrepreneur from Gugulethu, Cape Town, and nails have always been at the heart of my creativity. 
                Every woman can relate to the desire for beautiful nails — it's part of how we express ourselves and take pride in our appearance. 
                That shared love is what drives me: creating styles that make women feel confident, valued, and proud of who they are.
              </p>
            </article>

            <article className="about__card">
              <GiSoccerBall className="about__icon"/>
              <h4>Experience</h4>
              <p>
                I've been a nail tech for 4 years now. I started by working at BOA, thereafter, fueled by passion I started my own business.
              </p>
            </article>
            
          </div>
          <a href="#portfolio" className="btn btn-primary">Wanna see my work?</a>
        </div>
      </div>
    </section>
  )
}

export default About