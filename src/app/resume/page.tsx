// The CV lives in Google Drive so it can be updated without a redeploy.
const DRIVE_FILE_ID = "1-10pqJ-_NKdi5lq2-Yl4GQR_6n4HXDkG";

export default function Resume() {
  return (
    <div className="pt-6 pb-12 sm:pt-8 sm:pb-16">
      <iframe
        src={`https://drive.google.com/file/d/${DRIVE_FILE_ID}/preview`}
        title="Jasmine Li CV"
        width="100%"
        className="sm:h-[1000px] h-[600px]"
        allow="autoplay"
      ></iframe>
      <p className="mt-3 text-sm" style={{ color: "var(--text-secondary)" }}>
        <a
          className="hyperlink"
          href={`https://drive.google.com/file/d/${DRIVE_FILE_ID}/view`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open in Google Drive
        </a>
      </p>
    </div>
  );
}
