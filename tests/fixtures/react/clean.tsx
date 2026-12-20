import { useEffect } from 'react';

export function Avatar({ name, url }: { name: string; url: string }): React.JSX.Element {
  useEffect(() => {
    document.title = name;
  }, [name]);

  return <img alt={name} src={url} />;
}
