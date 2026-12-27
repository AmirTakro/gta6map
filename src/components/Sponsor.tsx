export const SPONSOR_URL = "https://t.me/RockstarFans";

export function Sponsor() {
  return (
    <a
      class="sponsor"
      href={SPONSOR_URL}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: "flex",
        "align-items": "center",
        "justify-content": "center",
        gap: "8px",
        width: "100%",
        padding: "12px 16px",
        "border-radius": "10px",
        "background-color": "#2AABEE",
        color: "#ffffff",
        "font-weight": 600,
        "text-decoration": "none",
      }}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
        <path d="M21.944 4.507a1.5 1.5 0 0 0-1.64-.263L2.88 11.153a1.5 1.5 0 0 0 .12 2.8413.99 1.246 1.547 4.864a1.5 1.5 0 0 0 2.53.6212.2" />
      </svg>
      <span>کانال تلگرام هواداران راکستار</span>
    </a>
  );
}
