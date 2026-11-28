import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import useUsers, { validateUsers } from './useUsers';
import DataState from './DataState';
const users = [{ first_name: 'Test', last_name: 'Fixture', email: 'test@example.invalid', salary: 10 }];
function Harness() { const result = useUsers(); return <><DataState {...result}/>{result.users.map(u => <p key={u.email}>{u.first_name}</p>)}</>; }
afterEach(() => jest.restoreAllMocks());
test('validates arrays, required strings and nonnegative finite salaries', () => {
  expect(validateUsers(users)).toEqual(users);
  for (const value of [{}, [null], [{...users[0], salary: -1}], [{...users[0], salary: '10'}], [{...users[0], email: ''}]]) expect(() => validateUsers(value)).toThrow();
});
test('loads immediately and cancels on unmount', async () => {
  global.fetch = jest.fn().mockResolvedValue({ok:true,json:async () => users});
  const view = render(<Harness/>);
  expect(screen.getByRole('status').textContent).toMatch(/Loading/);
  expect(await screen.findByText('Test')).toBeTruthy();
  expect(fetch.mock.calls[0][0]).toBe('/data.json');
  const signal = fetch.mock.calls[0][1].signal;
  view.unmount(); expect(signal.aborted).toBe(true);
});
test('HTTP failure is recoverable with retry', async () => {
  global.fetch = jest.fn().mockResolvedValueOnce({ok:false}).mockResolvedValueOnce({ok:true,json:async () => users});
  render(<Harness/>); await screen.findByRole('alert'); fireEvent.click(screen.getByRole('button', {name:'Try again'}));
  expect(await screen.findByText('Test')).toBeTruthy();
});
test('empty data has an explicit state', async () => {
  global.fetch = jest.fn().mockResolvedValue({ok:true,json:async () => []});
  render(<Harness/>); await waitFor(() => expect(screen.getByRole('status').textContent).toMatch(/No user/));
});
test('malformed response has a visible error', async () => {
  global.fetch = jest.fn().mockResolvedValue({ok:true,json:async () => ({})});
  render(<Harness/>); expect(await screen.findByRole('alert')).toBeTruthy();
});
