import { useEffect } from 'react'

import { useLocation } from 'react-router-dom'



/**

 * Sayfa pathname değişince tepeye alır; `#` ile gelen dahili bağlantılar için bileşene kaydırır.

 */

function ScrollToTop() {

  const { pathname, hash } = useLocation()



  useEffect(() => {

    if (hash) {

      const id = hash.slice(1)

      window.requestAnimationFrame(() => {

        document.getElementById(id)?.scrollIntoView({

          behavior: 'smooth',

          block: 'start',

        })

      })

      return

    }

    window.scrollTo({ top: 0, behavior: 'smooth' })

  }, [pathname, hash])



  return null

}



export default ScrollToTop

