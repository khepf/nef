import React from 'react';
import ReactDOM from 'react-dom';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

const routes = ['/', '/about', '/benefit', '/golf', '/contact', '/donate'];

routes.forEach((route) => {
  it(`renders ${route} without crashing`, () => {
    const div = document.createElement('div');
    ReactDOM.render(
      <MemoryRouter initialEntries={[route]}>
        <App />
      </MemoryRouter>,
      div
    );
    expect(div.innerHTML).not.toBe('');
    ReactDOM.unmountComponentAtNode(div);
  });
});
