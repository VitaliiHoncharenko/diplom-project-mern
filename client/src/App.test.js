import React from 'react';
import ReactDOM from 'react-dom';
import { act } from 'react-dom/test-utils';

test('shows the sign-in form when there is no saved session', async () => {
  const root = document.createElement('div');
  root.id = 'root';
  document.body.appendChild(root);
  try {
    const { default: App } = await import('./App');
    act(() => { ReactDOM.render(<App />, root); });
    expect(root.querySelector('#email')).toBeVisible();
    expect(root.querySelector('#password')).toBeVisible();
  } finally {
    act(() => { ReactDOM.unmountComponentAtNode(root); });
    root.remove();
  }
});
