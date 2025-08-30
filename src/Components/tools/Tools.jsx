import React from 'react'
import './Tools.css';
import {BsPatchCheckFill} from 'react-icons/bs'

const packageStructure = [
  {
    price: 300,
    packageName: 'manicure nails'
  }
]

const tool = () => {
  return (
    <section id="tools">
      <h5>Select the package you want below</h5>
      <h2>Available Packages</h2>

      <div className="container tool__container">
        <div className="tool__frontend">

          {/* Start of frontend section */}
          <h3>Manicure Packages</h3>
          <div className="tool__content">
            <article className="tool__details">
              <BsPatchCheckFill className="tool__details-icon" />
              <div>
                <h4>R300.00</h4>
                <small className="text-light">Package1</small>
              </div>
            </article>
            
            <article className="tool__details">
              <BsPatchCheckFill className="tool__details-icon" />
              <div>
                <h4>R500.00</h4>
                <small className="text-light">Package2</small>
              </div>
            </article>
            
            <article className="tool__details">
              <BsPatchCheckFill className="tool__details-icon" />
              <div>
                <h4>R1000.00</h4>
                <small className="text-light">Package3</small>
              </div>
            </article>

            <article className="tool__details">
              <BsPatchCheckFill className="tool__details-icon" />
              <div>
                <h4>R5000.00</h4>
                <small className="text-light">Package4</small>
              </div>
            </article>
          </div>
        </div>
        {/* End of Frontend section */}

        {/* Backend development */}
        <div className="tool__backend">
          <h3>Home Visits</h3>
          <div className="tool__content">

            <article className="tool__details">
              <BsPatchCheckFill className="tool__details-icon" />
              <div>
                <h4>R800.00</h4>
                <small className="text-light">Intermediate</small>
              </div>
            </article>

            <article className="tool__details">
              <BsPatchCheckFill className="tool__details-icon" />
              <div>
                <h4>R950.00</h4>
                <small className="text-light">Pedicure</small>
              </div>
            </article>

            <article className="tool__details">
              <BsPatchCheckFill className="tool__details-icon" />
              <div>
                <h4>R600.00</h4>
                <small className="text-light">Classic Gel and Acrylic</small>
              </div>
            </article>

            <article className="tool__details">
              <BsPatchCheckFill className="tool__details-icon" />
              <div>
                <h4>R450.00</h4>
                <small className="text-light">Basic Edge to Edge</small>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}

export default tool