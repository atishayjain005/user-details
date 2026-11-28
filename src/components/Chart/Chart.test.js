import { render, screen } from '@testing-library/react';
import Chart from './Chart';
jest.mock('react-chartjs-2', () => ({Pie: props => <div role={props.role} aria-label={props['aria-label']}>{props.data.labels.join(', ')}</div>}));
function mockData(salary) { global.fetch = jest.fn().mockResolvedValue({ok:true,json:async () => [{first_name:'Test',last_name:'Fixture',email:'test@example.invalid',salary}]}); }
test('provides exact readable values and a full-name chart label', async () => {
  mockData(12345); render(<Chart/>);
  expect(await screen.findByText('12,345')).toBeTruthy();
  expect(screen.getByRole('img').textContent).toBe('Test Fixture');
  expect(screen.getByRole('heading', {name:'Chart values'})).toBeTruthy();
});
test('zero totals explain why there is no chart while retaining values', async () => {
  mockData(0); render(<Chart/>);
  expect(await screen.findByText(/All salary values are zero/)).toBeTruthy();
  expect(screen.queryByRole('img')).toBeNull();
  expect(screen.getByText('Test Fixture')).toBeTruthy();
});
