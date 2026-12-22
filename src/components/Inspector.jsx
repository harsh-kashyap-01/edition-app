
import {
  Settings2,
  Image,
  Video,
  Music
} from 'lucide-react';

function Inspector({ selectedAsset }) {
  const getIcon = () => {
    if (selectedAsset?.type === 'video') return <Video size={24} />;
    if (selectedAsset?.type === 'audio') return <Music size={24} />;
    return <Image size={24} />;
  };

  return (
    <aside className="inspector">
      <div className="panel-heading">
        <Settings2 size={19} />
        <h3>Inspector</h3>
      </div>

      {!selectedAsset ? (
        <div className="inspector-empty">
          <Settings2 size={32} />
          <p>No item selected</p>
          <span>Select media to see its properties.</span>
        </div>
      ) : (
        <div className="inspector-content">
          <div className="inspector-preview">
            {selectedAsset.type === 'image' ? (
              <img src={selectedAsset.url} alt={selectedAsset.name} />
            ) : (
              getIcon()
            )}
          </div>

          <div className="inspector-section">
            <h4>Media Information</h4>

            <div className="property-row">
              <span>Name</span>
              <span className="property-value">
                {selectedAsset.name}
              </span>
            </div>

            <div className="property-row">
              <span>Type</span>
              <span className="property-value">
                {selectedAsset.type}
              </span>
            </div>

            <div className="property-row">
              <span>Size</span>
              <span className="property-value">
                {(selectedAsset.file.size / (1024 * 1024)).toFixed(2)} MB
              </span>
            </div>

            <div className="property-row">
              <span>Format</span>
              <span className="property-value">
                {selectedAsset.file.type || 'Unknown'}
              </span>
            </div>
          </div>

          <div className="inspector-section">
            <h4>Transform</h4>
            <p className="inspector-note">
              Transform controls will be added when we build the editing engine.
            </p>
          </div>
        </div>
      )}
    </aside>
  );
}

export default Inspector;
