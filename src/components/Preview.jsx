
import { useEffect, useRef } from 'react';

import {
  Play,
  Pause,
  MonitorPlay
} from 'lucide-react';

function Preview({
  selectedAsset,
  isPlaying,
  setIsPlaying
}) {
  const mediaRef = useRef(null);

  useEffect(() => {
    const media = mediaRef.current;

    if (!media || !selectedAsset) return;

    if (isPlaying && selectedAsset.type !== 'image') {
      media.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      media.pause();
    }
  }, [isPlaying, selectedAsset, setIsPlaying]);

  const handleEnded = () => {
    setIsPlaying(false);
  };

  return (
    <section className="preview-panel">
      <div className="preview-heading">
        <h3>Preview</h3>
        <span>16:9</span>
      </div>

      <div className="preview-screen">
        {!selectedAsset ? (
          <div className="preview-empty">
            <MonitorPlay size={48} />
            <h3>Preview Window</h3>
            <p>Select media to preview it here.</p>
          </div>
        ) : (
          <>
            {selectedAsset.type === 'image' && (
              <img
                className="preview-image"
                src={selectedAsset.url}
                alt={selectedAsset.name}
              />
            )}

            {selectedAsset.type === 'video' && (
              <video
                ref={mediaRef}
                className="preview-video"
                src={selectedAsset.url}
                onEnded={handleEnded}
                controls
              />
            )}

            {selectedAsset.type === 'audio' && (
              <div className="preview-audio">
                <MonitorPlay size={45} />
                <h3>{selectedAsset.name}</h3>

                <audio
                  ref={mediaRef}
                  src={selectedAsset.url}
                  onEnded={handleEnded}
                  controls
                />
              </div>
            )}
          </>
        )}
      </div>

      <div className="preview-controls">
        <button
          className="play-button"
          disabled={!selectedAsset || selectedAsset.type === 'image'}
          onClick={() => setIsPlaying(!isPlaying)}
        >
          {isPlaying ? <Pause size={19} /> : <Play size={19} />}
        </button>

        <span>
          {selectedAsset ? selectedAsset.name : 'No media selected'}
        </span>
      </div>
    </section>
  );
}

export default Preview;
