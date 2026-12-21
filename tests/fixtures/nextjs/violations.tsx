export function Banner({ url }: { url: string }): React.JSX.Element {
  return (
    <div>
      <script src="/analytics.js" />
      <img
        alt="Banner"
        src={url}
      />
    </div>
  );
}
