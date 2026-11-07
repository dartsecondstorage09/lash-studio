import { useEffect } from "react";

function InstagramEmbed({ url, caption = true }) {
  useEffect(() => {
    if (!window.instgrm) {
      const script = document.createElement("script");
      script.src = "https://www.instagram.com/embed.js";
      script.async = true;
      script.onload = () => window.instgrm?.Embeds.process();
      document.body.appendChild(script);
    } else {
      window.instgrm.Embeds.process();
    }
  }, [url]);

  return (
    <blockquote
      className="instagram-media"
      data-instgrm-permalink={url}
      data-instgrm-captioned={caption ? "" : undefined}
      data-instgrm-version="14"
      style={{ margin: 0 }}
    />
  );
}

export default InstagramEmbed;
