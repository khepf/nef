import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

// Tell React 18 this is a test environment so act() works without warnings.
global.IS_REACT_ACT_ENVIRONMENT = true;

const routes = ['/', '/about', '/benefit', '/golf', '/contact', '/donate'];

routes.forEach((route) => {
  it(`renders ${route} without crashing`, () => {
    const div = document.createElement('div');
    const root = createRoot(div);
    // root.render is React's, not Testing Library's; this lint rule mistakes it.
    // eslint-disable-next-line testing-library/no-unnecessary-act
    act(() => {
      root.render(
        <MemoryRouter initialEntries={[route]}>
          <App />
        </MemoryRouter>
      );
    });
    expect(div.innerHTML).not.toBe('');
    act(() => root.unmount());
  });
});
