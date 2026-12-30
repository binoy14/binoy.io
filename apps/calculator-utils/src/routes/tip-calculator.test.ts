import { fireEvent, render, screen } from '@testing-library/svelte/svelte5';
import Page from './+page.svelte';

test('adds optional tax to the total without tipping on it', async () => {
  render(Page);

  const subtotal = screen.getByLabelText('Subtotal before tax');
  const tax = screen.getByLabelText('Tax amount ($, optional)');

  await fireEvent.input(subtotal, { target: { value: '100' } });
  await fireEvent.click(screen.getByRole('button', { name: '20%' }));
  expect(screen.getByText('20.00')).toBeTruthy();
  expect(screen.getByText('120.00')).toBeTruthy();

  await fireEvent.input(tax, { target: { value: '8.75' } });
  expect(screen.getByText('20.00')).toBeTruthy();
  expect(screen.getByText('128.75')).toBeTruthy();

  await fireEvent.input(tax, { target: { value: '' } });
  expect(screen.getByText('120.00')).toBeTruthy();

  await fireEvent.input(tax, { target: { value: '8.75' } });
  await fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
  expect((tax as HTMLInputElement).value).toBe('');
  expect(screen.getAllByText('0.00')).toHaveLength(2);
});
