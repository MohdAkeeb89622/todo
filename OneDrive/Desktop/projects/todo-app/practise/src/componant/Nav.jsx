import Hamburger from 'hamburger-react'
import React from 'react'
import Sidenav from './Sidenav'
import { useState } from 'react'

const Nav = () => {

    const [open, setOpen] = useState(false);

  return (
    <div>
      <Hamburger toggled={open} toggle={setOpen} /> 
      {open && <Sidenav/>}
      {open.toString()}
    </div>
  )
}

export default Nav
