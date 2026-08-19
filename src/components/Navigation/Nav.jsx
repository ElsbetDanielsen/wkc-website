import { useState } from 'react';
import { NavLink } from 'react-router-dom'
import { NavButton } from './NavButton'
import styles from './nav.module.css'

function Nav() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const Separator = () => {
    return (
      <p className="text-xxs text-gray-500 mx-10">//</p>
    )
  }

  return (
    <nav className={styles.navBar}>
      <NavButton isOpen={isOpen} toggleMenu={toggleMenu} />

      <div className={`${styles.navLinks} ${isOpen ? styles.open : ''}`}>
        <NavLink to='/film' onClick={() => setIsOpen(false)}>Film</NavLink>
        <Separator />
        <NavLink to='/wedding' onClick={() => setIsOpen(false)}>Bryllup</NavLink>
        <Separator />
        <NavLink to='/street' onClick={() => setIsOpen(false)}>Street</NavLink>
        <Separator />
        <NavLink to='/animals' onClick={() => setIsOpen(false)}>Dyr</NavLink>
        <Separator />
        <NavLink to='/contact' onClick={() => setIsOpen(false)}>Kontakt</NavLink>
      </div>
    </nav>
  )
}

export default Nav