function BrowserBar({ label }) {
  return (
    <div className="browser-bar">
      <span className="dots">
        <i />
        <i />
        <i />
      </span>
      <span>{label}</span>
      <span>✦ 2026</span>
    </div>
  );
}

export default BrowserBar;
