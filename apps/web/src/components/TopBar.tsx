import { Bell, Menu, Search, UserRound } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface TopBarProps {
  onToggleNavigation: () => void;
}

export function TopBar({ onToggleNavigation }: TopBarProps) {
  return (
    <header className="top-bar">
      <button
        className="icon-button mobile-only"
        type="button"
        aria-label="Abrir navegação"
        onClick={onToggleNavigation}
      >
        <Menu size={20} />
      </button>

      <div className="brand">
        <BrandMark />
        <div>
          <strong>Factory Hub</strong>
          <span>Mapa industrial</span>
        </div>
      </div>

      <label className="search-box">
        <Search size={17} />
        <input aria-label="Buscar ativo ou TAG" placeholder="Buscar ativo ou TAG" />
        <kbd>⌘ K</kbd>
      </label>

      <div className="top-actions">
        <button className="icon-button" type="button" aria-label="Notificações">
          <Bell size={19} />
          <span className="notification-dot" />
        </button>
        <button className="profile-button" type="button">
          <span className="avatar"><UserRound size={17} /></span>
          <span className="profile-copy">
            <strong>Administrador</strong>
            <small>Piloto Prédio 1</small>
          </span>
        </button>
      </div>
    </header>
  );
}
