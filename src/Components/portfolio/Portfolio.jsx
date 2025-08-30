import React from 'react'
import './Portfolio.css'
import nails1 from '../../images/images/nails1.jpg'
import nails2 from '../../images/images/nails2.jpg'
import nails3 from '../../images/images/nails3.jpg'

const Portfolio = () => {

  return (
    <section id="portfolio">
      <h5>My Recent Work</h5>
      <h2>Portfolio</h2>

      <div className="container portfolio__container">

        <article className="portfolio__item">
          <div className="portfolio__item-image">
            <img src={nails1} alt="" />
          </div>
          <h3>Classic Manicure</h3>
          <div className="portfolio__item-cta">
            <a href="" className="btn" target="_blank" rel="noreferrer">Book Now</a>
            <a href="" className="btn btn-primary" target="_blank" rel="noreferrer">Live Demo</a>
          </div>
        </article>

        <article className="portfolio__item">
          <div className="portfolio__item-image">
            <img src={nails2} alt="" />
          </div>
          <h3>Gel plus Acrylic Manicure</h3>
          <div className="portfolio__item-cta">
            <a href="" className="btn" target="_blank" rel="noreferrer">Book Now</a>
            <a href="" className="btn btn-primary" target="_blank" rel="noreferrer">Live Demo</a>
          </div>
        </article>

        <article className="portfolio__item">
          <div className="portfolio__item-image">
            <img src={nails3} alt="" />
          </div>
          <h3>Dip Powder</h3>
          <div className="portfolio__item-cta">
            <a href="" className="btn" target="_blank" rel="noreferrer">Book Now</a>
            <a href="" className="btn btn-primary" target="_blank" rel="noreferrer">Live Demo</a>
          </div>
        </article>
      </div>
    </section>
  )
}

export default Portfolio