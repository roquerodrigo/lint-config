import { useEffect, useState } from 'react';

export function Avatar({ name, url }: { name: string; url: string }): React.JSX.Element {
  const [shown, setShown] = useState(false);
  if (name.length > 0) {
    useEffect(() => {
      setShown(url.length > 0);
    }, []);
  }

  return <img src={shown ? url : ''} />;
}
