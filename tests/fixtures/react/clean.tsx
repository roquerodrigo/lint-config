import { useEffect } from 'react';

const frame = {
  height: 40,
  width: 40,
};
const label = { role: 'img' };

export function Avatar({ name, url }: { name: string; url: string }): React.JSX.Element {
  useEffect(() => {
    document.title = name;
  }, [name]);

  return (
    <figure {...label}>
      <img
        alt={name}
        src={url}
        style={frame}
      />
    </figure>
  );
}
