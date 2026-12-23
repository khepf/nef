import React from 'react';

/* A responsive 16:9 YouTube player. Uses youtube-nocookie.com so no YouTube
   cookies are set until the visitor plays the video, and loading="lazy" so the
   player only loads when it scrolls near the screen. */
const VideoEmbed = ({ id, title }) => (
  <div className="VideoEmbed">
    <iframe
      src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`}
      title={title}
      loading="lazy"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    />
  </div>
);

export default VideoEmbed;
