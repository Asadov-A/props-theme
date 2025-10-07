import React from 'react'
import './sect1-card.css'


function sect1Card(props) {
  return (
    <div className='user-card'>
        <img className='user-photo' src={props.userPhoto} alt="" />
        <h3 className='user-name'>{props.userName}</h3>
        <p className='user-role'>{props.userRole}</p>
        <p className='user-direction'>{props.userDirection}</p>
    </div>
  )
}

export default sect1Card