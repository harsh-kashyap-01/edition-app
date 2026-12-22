
import { useRef, useState } from 'react';

import {
  Upload,
  Search,
  Plus,
  Image as ImageIcon,
  Video,
  Music,
  FolderOpen,
  FilePlus2
} from 'lucide-react';

function MediaPanel({
  activePanel,
  assets = [],
  selectedAsset,
  setSelectedAsset,
  onImport,
  onAddToTimeline
}) {
  const fileInputRef = useRef(null);
  const [search, setSearch] = useState('');

  const filteredAssets = assets.filter((asset) =>
    asset.name.toLowerCase().includes(search.toLowerCase()) &&
    (
      activePanel === 'Media' ||
      (activePanel === 'Images' && asset.type === 'image') ||
      (activePanel === 'Audio' && asset.type === 'audio')
    )
  );

  const getIcon = (type) => {
    if (type === 'image') return <ImageIcon size={18} />;
    if (type === 'video') return <Video size={18} />;
    if (type === 'audio') return <Music size={18} />;
    return <FilePlus2 size={18} />;
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <section className="media-panel">

      {/* Panel Header */}
      <div className="panel-heading">
        <div>
          <h2>{activePanel}</h2>
          <p>Manage your project assets</p>
        </div>

        <button
          className="icon-button"
          onClick={handleImportClick}
          title="Import media"
        >
          <Upload size={18} />
        </button>
      </div>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,video/*,audio/*"
        multiple
        hidden
        onChange={onImport}
      />

      {/* Import Button */}
      <button
        className="import-button"
        onClick={handleImportClick}
      >
        <Upload size={18} />
        Import Media
      </button>

      {/* Search */}
      <div className="media-search">
        <Search size={17} />

        <input
          type="text"
          placeholder="Search assets..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Asset Count */}
      <div className="media-section-title">
        <span>PROJECT ASSETS</span>
        <span>{filteredAssets.length}</span>
      </div>

      {/* Media List */}
      <div className="media-assets">

        {filteredAssets.length === 0 ? (
          <div className="empty-media">
            <FolderOpen size={35} />

            <h3>No media found</h3>

            <p>
              Import images, videos or audio files
              to get started.
            </p>
          </div>
        ) : (

          filteredAssets.map((asset) => (
            <div
              key={asset.id}
              className={`media-asset ${
                selectedAsset?.id === asset.id
                  ? 'selected'
                  : ''
              }`}
              onClick={() => setSelectedAsset(asset)}
              onDoubleClick={() => onAddToTimeline(asset)}
            >

              <div className="asset-thumbnail">

                {asset.type === 'image' ? (
                  <img
                    src={asset.url}
                    alt={asset.name}
                  />
                ) : asset.type === 'video' ? (
                  <video
                    src={asset.url}
                    muted
                    preload="metadata"
                  />
                ) : (
                  <div className="audio-thumbnail">
                    <Music size={25} />
                  </div>
                )}

              </div>

              <div className="asset-details">
                <span className="asset-name">
                  {asset.name}
                </span>

                <span className="asset-type">
                  {asset.type.toUpperCase()}
                </span>
              </div>

              <button
                className="asset-add-button"
                title="Add to timeline"
                onClick={(e) => {
                  e.stopPropagation();
                  onAddToTimeline(asset);
                }}
              >
                <Plus size={17} />
              </button>

            </div>
          ))

        )}

      </div>

    </section>
  );
}

export default MediaPanel;
