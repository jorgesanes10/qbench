import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import DatePicker from './DatePicker';

describe('DatePicker', () => {
  it('renders the label and button', () => {
    render(<DatePicker label="Start Date" />);
    expect(screen.getByText('Start Date')).toBeInTheDocument();
    expect(screen.getByRole('button')).toHaveTextContent('Select date');
  });

  it('opens the calendar popover when button is clicked', async () => {
    render(<DatePicker label="Start Date" />);
    const button = screen.getByRole('button');
    await userEvent.click(button);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('selects a date and displays it on the button', async () => {
    render(<DatePicker label="Start Date" />);
    const button = screen.getByRole('button');
    await userEvent.click(button);

    const dayButton = await screen.findByText('15');
    await userEvent.click(dayButton);

    await waitFor(() => {
      expect(button.textContent).toMatch(/\d{1,2}\/\d{1,2}\/\d{4}/); // MM/DD/YYYY
    });
  });

  it('closes the popover after selecting a date', async () => {
    render(<DatePicker label="Start Date" />);
    await userEvent.click(screen.getByRole('button'));

    const dayButton = await screen.findByText('15');
    await userEvent.click(dayButton);

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });
});
