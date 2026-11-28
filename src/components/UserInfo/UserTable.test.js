import { render, screen } from '@testing-library/react';
import UserTable from './UserTable';
test('renders scoped headers, caption, readable salary and keyboard scroll region', async () => {
  global.fetch = jest.fn().mockResolvedValue({ok:true,json:async () => [{first_name:'Test',last_name:'Fixture',email:'test@example.invalid',salary:12345}]});
  render(<UserTable/>);
  expect(await screen.findByRole('cell', {name:'12,345'})).toBeTruthy();
  expect(screen.getAllByRole('columnheader')).toHaveLength(5);
  expect(screen.getByRole('rowheader').getAttribute('scope')).toBe('row');
  expect(screen.getByRole('region', {name: /scroll horizontally/}).getAttribute('tabindex')).toBe('0');
  expect(screen.getByText('1 records from the bundled dataset')).toBeTruthy();
});
