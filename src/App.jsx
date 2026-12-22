
import { useState } from 'react';

import Header from './components/Header.jsx';
import Sidebar from './components/Sidebar.jsx';
import MediaPanel from './components/MediaPanel.jsx';
import Preview from './components/Preview.jsx';
import Inspector from './components/Inspector.jsx';
import Timeline from './components/Timeline.jsx';

import './App.css';

function App() {
  const [activePanel, setActivePanel] = useState('Media');
  const [assets, setAssets] = useState([]);
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [timelineClips, setTimelineClips] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);

  // Import media files
  const handleImport = (event) => {
    const files = Array.from(event.target.files || []);

    const importedAssets = files
      .filter((file) =>
        file.type.startsWith('image/') ||
        file.type.startsWith('video/') ||
        file.type.startsWith('audio/')
      )
      .map((file) => ({
        id: crypto.randomUUID(),
        name: file.name,
        type: file.type.startsWith('image/')
          ? 'image'
          : file.type.startsWith('video/')
            ? 'video'
            : 'audio',
        url: URL.createObjectURL(file),
        file,
      }));

    setAssets((previous) => [...previous, ...importedAssets]);

    event.target.value = '';
  };

  // Add selected media to timeline
  const handleAddToTimeline = (asset) => {
    if (!asset) return;

    const newClip = {
      ...asset,
      clipId: crypto.randomUUID(),
    };

    setTimelineClips((previous) => [...previous, newClip]);
  };

  return (
    <div className="app">

      <Header />

      <main className="editor">

        <Sidebar
          activePanel={activePanel}
          setActivePanel={setActivePanel}
        />

        <MediaPanel
          activePanel={activePanel}
          assets={assets}
          selectedAsset={selectedAsset}
          setSelectedAsset={setSelectedAsset}
          onImport={handleImport}
          onAddToTimeline={handleAddToTimeline}
        />

        <Preview
          selectedAsset={selectedAsset}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
        />

        <Inspector
          selectedAsset={selectedAsset}
        />

      </main>

      <Timeline
        clips={timelineClips}
      />

    </div>
  );
}

export default App;
