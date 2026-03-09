import React from 'react'
import chefLogo from '../assets/chef-log.jpg'

export const Header = () => {
  return (
        <header className='header-container'>
                <img src={chefLogo} alt="logo-image"/>
                <h1>Chef Chen</h1>
        </header>
  )
}
