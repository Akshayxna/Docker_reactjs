import React from 'react';
import ReactDOM from 'react-dom';
import axios from 'axios';
import App from './App';

jest.mock('axios');

it('renders without crashing', () => {
  axios.get.mockImplementation(() =>
    Promise.resolve({
      data: {
        btc: { last: '50000000', volume: '100', high: '51000000', low: '49000000' }
      }
    })
  );
  const div = document.createElement('div');
  ReactDOM.render(<App />, div);
  ReactDOM.unmountComponentAtNode(div);
});
