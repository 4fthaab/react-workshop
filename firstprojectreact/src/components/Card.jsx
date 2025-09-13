import React from 'react'
import './Card.css'
import pic from '../assets/afthab.jpg'

const Card = ({fullName, className, mobile, admnNo}) => {
  return (
    <section>
      <div>
      <h2>ILAHIA COLLEGE OF ENGINEERING & TECHNOLOGY</h2>
            <img src={pic} alt="Person 1"/>
          <div>
            <h3>{fullName}</h3>
            <h5>{className}</h5>
            <h6><strong>Ph : </strong>{mobile}</h6>
            <h6><strong>Admn No : </strong>{admnNo}</h6>
          </div>
        </div>
    </section>
  )
}

export default Card