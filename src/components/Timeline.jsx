
import {
  Video,
  Type,
  Music,
  Plus
} from 'lucide-react';

function Timeline({ clips }) {
  const videoClips = clips.filter(
    (clip) => clip.type === 'video' || clip.type === 'image'
  );

  const audioClips = clips.filter(
    (clip) => clip.type === 'audio'
  );

  return (
    <section className="timeline">
      <div className="timeline-header">
        <h3>Timeline</h3>

        <div className="timeline-tools">
          <span>{clips.length} clips</span>
        </div>
      </div>

      <div className="timeline-ruler">
        {Array.from({ length: 11 }, (_, index) => (
          <div className="ruler-mark" key={index}>
            <span>{index}s</span>
          </div>
        ))}
      </div>

      <div className="timeline-tracks">

        <div className="timeline-track">
          <div className="track-label">
            <Video size={17} />
            <span>Video</span>
          </div>

          <div className="track-content">
            {videoClips.map((clip) => (
              <div
                className="timeline-clip video-clip"
                key={clip.clipId}
                title={clip.name}
              >
                {clip.type === 'image' && (
                  <img src={clip.url} alt="" />
                )}

                <span>{clip.name}</span>
              </div>
            ))}

            {videoClips.length === 0 && (
              <span className="track-placeholder">
                Add video or image clips here
              </span>
            )}
          </div>
        </div>

        <div className="timeline-track">
          <div className="track-label">
            <Type size={17} />
            <span>Text</span>
          </div>

          <div className="track-content">
            <span className="track-placeholder">
              Text layers will appear here
            </span>
          </div>
        </div>

        <div className="timeline-track">
          <div className="track-label">
            <Music size={17} />
            <span>Audio</span>
          </div>

          <div className="track-content">
            {audioClips.map((clip) => (
              <div
                className="timeline-clip audio-clip"
                key={clip.clipId}
                title={clip.name}
              >
                <Music size={15} />
                <span>{clip.name}</span>
              </div>
            ))}

            {audioClips.length === 0 && (
              <span className="track-placeholder">
                Add audio clips here
              </span>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}

export default Timeline;
