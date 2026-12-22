
import {
  Film,
  Undo2,
  Redo2,
  Settings,
  Download
} from 'lucide-react';

function Header() {
  return (
    <header className="header">

      <div className="header-left">
        <div className="app-logo">
          <Film size={22} />
        </div>

        <span className="app-name">VIDEO EDITOR</span>

        <div className="header-divider"></div>

        <input
          className="project-name"
          type="text"
          defaultValue="Untitled Project"
        />
      </div>

      <div className="header-right">
        <button className="header-button" title="Undo">
          <Undo2 size={18} />
        </button>

        <button className="header-button" title="Redo">
          <Redo2 size={18} />
        </button>

        <div className="header-divider"></div>

        <button className="header-button" title="Settings">
          <Settings size={18} />
        </button>

        <button className="export-button">
          <Download size={17} />
          Export
        </button>
      </div>

    </header>
  );
}

export default Header;
