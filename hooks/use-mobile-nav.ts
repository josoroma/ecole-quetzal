import { useState } from 'react'

/** Open state of the slide-out menu on small screens. */
export const useMobileNav = () => {
  const [isOpen, setIsOpen] = useState(false)

  const onNavigate = () => setIsOpen(false)

  return { isOpen, onOpenChange: setIsOpen, onNavigate }
}
