export const SPONSOR_URL = "https://t.me/RockstarFans";

export function Sponsor() {
  return (
    <a
      className="sponsor"
      href={SPONSOR_URL}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px",
        width: "100%",
        padding: "12px 16px",
        borderRadius: "10px",
        backgroundColor: "#2AABEE",
        color: "#ffffff",
        fontWeight: 600,
        textDecoration: "none",
      }}
    >
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        aria-hidden="true"
        fill="currentColor"
      >
        <path d="M21.944 4.507a1.5 1.5 0 0 0-1.64-.263L2.88 11.153a1.5 1.5 0 0 0 .12 2.84l3.99 1.246 1.547 4.864a1.5 1.5 0 0 0 2.53.62l2.256-2.256 4.13 3.04a1.5 1.5 0 0 0 2.368-.885l2.74-14.23a1.5 1.5 0 0 0-.547-1.885ZM8.59 14.376l9.62-6.11-7.43 7.67-.31 3.31-1.88-4.87Z" />
      </svg>
      <span>کانال تلگرام هواداران راکستار</span>
    </a>
  );
}
