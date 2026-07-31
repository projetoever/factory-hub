import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('Factory Hub map', () => {
  it('renders the M37 map and its main modules', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Mapa da Máquina 37' })).toBeInTheDocument();
    expect(screen.getByText(/Linha Haina · fraldas e absorventes/i)).toBeInTheDocument();
    expect(screen.getAllByText('Maker').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Embaladora 1').length).toBeGreaterThan(0);
  });

  it('opens the contextual details from the illustrated production line', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Abrir Moinho' }));
    expect(screen.getByRole('heading', { name: 'Moinho de celulose', level: 3 })).toBeInTheDocument();
  });

  it('opens the dedicated mezzanine map', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /Mezanino elétrico 5 painéis/i }));
    expect(screen.getByRole('heading', { name: 'Mapa elétrico do Maker' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Painel 5/i })).toBeInTheDocument();
  });
});
