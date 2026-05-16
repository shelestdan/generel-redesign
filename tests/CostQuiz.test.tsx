import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../src/App';

describe('Cost quiz', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('opens the top questionnaire and saves a demo quote request', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getAllByRole('button', { name: /узнать стоимость/i })[0]);
    await user.click(screen.getByRole('button', { name: /далее/i }));

    await user.type(screen.getByLabelText(/марка авто/i), 'Toy');
    await user.click(screen.getByRole('button', { name: /toyota camry/i }));
    await user.type(screen.getByLabelText(/год выпуска/i), '2021');
    await user.click(screen.getByRole('button', { name: /далее/i }));

    await user.click(screen.getByRole('button', { name: /лобовое стекло/i }));
    await user.click(screen.getByRole('button', { name: /далее/i }));

    await user.click(screen.getByRole('button', { name: /telegram/i }));
    await user.type(screen.getByLabelText(/номер телефона/i), '+7 937 667-00-17');
    await user.click(screen.getByRole('button', { name: /получить результат/i }));

    expect(screen.getAllByText(/заявка сохранена/i)[0]).toBeInTheDocument();

    const saved = JSON.parse(localStorage.getItem('generel_quote_requests') || '[]');
    expect(saved).toHaveLength(1);
    expect(saved[0]).toMatchObject({
      brand: 'Toyota',
      model: 'Camry',
      year: '2021',
      selectedCarId: 'toyota-camry',
      packageName: 'Лобовое стекло: ЭКОНОМ',
      estimatedPrice: '2 400 ₽',
      contactMethod: 'Telegram',
      phone: '+7 (937) 667-00-17',
      phoneDigits: '79376670017',
    });
    expect(saved[0].zoneDetails).toHaveLength(1);
  });

  it('adds fixation addon price for magnets', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getAllByRole('button', { name: /узнать стоимость/i })[0]);
    await user.click(screen.getByRole('button', { name: /далее/i }));

    await user.type(screen.getByLabelText(/марка авто/i), 'Toyota');
    await user.type(screen.getByLabelText(/модель/i), 'Camry');
    await user.type(screen.getByLabelText(/год выпуска/i), '2021');
    await user.click(screen.getByRole('button', { name: /далее/i }));

    await user.click(screen.getByRole('button', { name: /два передних/i }));
    await user.click(screen.getByRole('button', { name: /далее/i }));

    await user.type(screen.getByLabelText(/номер телефона/i), '+7 999 111-22-33');
    await user.click(screen.getByRole('button', { name: /получить результат/i }));

    const saved = JSON.parse(localStorage.getItem('generel_quote_requests') || '[]');
    expect(saved[0]).toMatchObject({
      estimatedPrice: '4 200 ₽',
      totalPrice: 4200,
    });
    expect(saved[0].zoneDetails[0]).toMatchObject({
      glass: 'Два передних',
      material: 'СТАНДАРТ',
      install: 'Магниты',
      basePrice: 3200,
      installPrice: 1000,
      price: 4200,
    });
  });
});
