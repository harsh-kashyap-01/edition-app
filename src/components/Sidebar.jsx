
import {
  Images,
  Music,
  Type,
  Sticker,
  Sparkles,
  Image
} from 'lucide-react';

const panels = [
  { name: 'Media', icon: Images },
  { name: 'Audio', icon: Music },
  { name: 'Text', icon: Type },
  { name: 'Stickers', icon: Sticker },
  { name: 'Effects', icon: Sparkles },
  { name: 'Images', icon: Image }
];

function Sidebar({ activePanel, setActivePanel }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-items">
        {panels.map((panel) => {
          const Icon = panel.icon;

          return (
            <button
              key={panel.name}
              className={`sidebar-item ${
                activePanel === panel.name ? 'active' : ''
              }`}
              onClick={() => setActivePanel(panel.name)}
            >
              <Icon size={21} />
              <span>{panel.name}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}

export default Sidebar;
