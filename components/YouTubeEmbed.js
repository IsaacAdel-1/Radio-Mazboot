export default function YouTubeEmbed({ id, title, autoplay = false }) {
  const src = `https://www.youtube-nocookie.com/embed/${id}?rel=0${
    autoplay ? "&autoplay=1" : ""
  }`;
  return (
    <div className="yt-frame">
      <iframe
        key={id + (autoplay ? "1" : "0")}
        src={src}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  );
}
