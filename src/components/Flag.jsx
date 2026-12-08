const CODES = {
  france: "fr",
  germany: "de",
  uk: "gb",
  canada: "ca",
  australia: "au",
  usa: "us",
};

export default function Flag({ code, className = "h-3.5 w-5" }) {
  const file = CODES[code] || code;
  if (!file) return null;
  return (
    <img
      src={`/flags/${file}.svg`}
      alt=""
      aria-hidden="true"
      draggable="false"
      className={`inline-block shrink-0 rounded-[2px] object-cover ring-1 ring-slate-900/10 ${className}`}
    />
  );
}
