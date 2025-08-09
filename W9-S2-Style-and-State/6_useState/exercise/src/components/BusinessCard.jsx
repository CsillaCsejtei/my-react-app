import React from 'react';
import './BusinessCard.css';
import profileImage from "../assets/images/0.jpg"

function BusinessCard({contact}) {

  const {name, position, email, phone, website} = contact;
  return (
    <div className="business-card">
      <div className="photo-placeholder">
        <img src={profileImage} alt={`${name}'s profile`} />
        
      </div>
      <div className="contact-info">
        <h2>{name}</h2>
        <p>Position: {position}</p>
        <p>Email: {email}</p>
        <p>Phone: {phone}</p>
        <p>Website: {website}</p>
      </div>
    </div>
  );
}

export default BusinessCard;
