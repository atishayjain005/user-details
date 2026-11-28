import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, useNavigate } from 'react-router-dom';
import App from './App';
jest.mock('./components/Chart/Chart', () => () => <h1>Chart view</h1>);
jest.mock('./components/UserInfo/UserTable', () => () => <h1>Table view</h1>);
function Back() { const navigate = useNavigate(); return <button onClick={() => navigate(-1)}>Back</button>; }
test('direct chart links navigate to the table and preserve browser history', () => {
  render(<MemoryRouter initialEntries={['/page-two/']}><App/><Back/></MemoryRouter>);
  fireEvent.click(screen.getByRole('link', {name:'View user table'}));
  expect(screen.getByText('Table view')).toBeTruthy();
  fireEvent.click(screen.getByRole('button', {name:'Back'}));
  expect(screen.getByText('Chart view')).toBeTruthy();
  expect(screen.getByRole('link', {name:'View user table'})).toBeTruthy();
});
test('unknown routes provide a recovery link', () => {
  render(<MemoryRouter initialEntries={['/missing']}><App/></MemoryRouter>);
  fireEvent.click(screen.getByRole('link', {name:'Return to user table'}));
  expect(screen.getByText('Table view')).toBeTruthy();
});
