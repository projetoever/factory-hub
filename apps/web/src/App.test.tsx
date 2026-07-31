import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

function openMachine37() {
  fireEvent.click(screen.getByRole('button', { name: 'Abrir detalhamento da Máquina 37' }));
}

describe('Factory Hub map', () => {
  it('starts on the provisional vertical map of Building 1', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Mapa geral do Prédio 1' })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Mapa geral do Prédio 1' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Abrir detalhamento da Máquina 37' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ver levantamento pendente da Máquina 12' })).toBeInTheDocument();
  });

  it('opens the detailed Haina map from the M37 building position', () => {
    render(<App />);
    openMachine37();

    expect(screen.getByRole('heading', { name: 'Mapa da Máquina 37' })).toBeInTheDocument();
    expect(screen.getByText(/Linha Haina · fraldas e absorventes/i)).toBeInTheDocument();
    expect(screen.getAllByText('Maker').length).toBeGreaterThan(0);
  });

  it('shows pending survey context without leaving the building map', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Ver levantamento pendente da Máquina 15' }));
    expect(screen.getByRole('heading', { name: 'Máquina 15', level: 3 })).toBeInTheDocument();
    expect(screen.getByText(/modelo, dimensões, módulos e dados técnicos aguardam levantamento oficial/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Mapa geral do Prédio 1' })).toBeInTheDocument();
  });

  it('opens contextual details from the illustrated production line', () => {
    render(<App />);
    openMachine37();

    fireEvent.click(screen.getByRole('button', { name: 'Abrir Moinho' }));
    expect(screen.getByRole('heading', { name: 'Moinho de celulose', level: 3 })).toBeInTheDocument();
  });

  it('returns from the M37 detail to the building map', () => {
    render(<App />);
    openMachine37();

    fireEvent.click(screen.getByRole('button', { name: 'Voltar ao Prédio 1' }));
    expect(screen.getByRole('heading', { name: 'Mapa geral do Prédio 1' })).toBeInTheDocument();
  });

  it('opens the dedicated mezzanine map from the M37', () => {
    render(<App />);
    openMachine37();

    fireEvent.click(screen.getByRole('button', { name: /Mezanino elétrico 5 painéis/i }));
    expect(screen.getByRole('heading', { name: 'Mapa elétrico do Maker' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Painel 5/i })).toBeInTheDocument();
  });
});
