import { useInstagramPostsFromSheet } from "../useInstagramPostsFromSheet";
import InstagramEmbed from "./InstagramEmbed";

function Gallery() {
  const { posts, status } = useInstagramPostsFromSheet(3);

  return (
    <section className="gallery" id="gallery">
      <header>
        <div>
          <p className="eyebrow">THE LOOKBOOK</p>
          <h2>
            Recent
            <br />
            <em>muses.</em>
          </h2>
        </div>
        <p>
          Each set is personalized. These are only a few beautiful
          possibilities.
        </p>
      </header>
      <div className="gallery-grid">
        {status === "loading" && (
          <p className="svc-status">Loading Instagram posts…</p>
        )}
        {status === "error" && (
          <p className="svc-status">Failed to load Instagram posts.</p>
        )}
        {status === "ready" &&
          posts.map((post) => (
            <InstagramEmbed
              key={post.url}
              url={post.url}
              caption={post.caption}
            />
          ))}
        {status === "ready" && posts.length === 0 && (
          <div className="gallery-fallback">
            <p>Fresh looks are on the way.</p>
            <a
              href="https://www.instagram.com/beautyandbarbellls/"
              target="_blank"
              rel="noreferrer"
            >
              Follow us on Instagram ↗
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
export default Gallery;
