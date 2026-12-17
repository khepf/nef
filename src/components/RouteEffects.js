import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_NAME = 'The Nick Erdy Foundation';

const TITLES = {
  '/': SITE_NAME,
  '/about': `About | ${SITE_NAME}`,
  '/benefit': `Annual Benefit | ${SITE_NAME}`,
  '/golf': `Golf Outing | ${SITE_NAME}`,
  '/contact': `Contact | ${SITE_NAME}`,
  '/donate': `Donate | ${SITE_NAME}`,
};

/*
 * On every page change: start at the top of the new page (unless the link
 * points at a #section) and set the browser tab title.
 */
const RouteEffects = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = TITLES[pathname] || SITE_NAME;
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};

export default RouteEffects;
