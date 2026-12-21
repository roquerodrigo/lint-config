import type { RuleCases } from '../support/rule-cases.ts';

export const reactCases: RuleCases = {
  'jsx-a11y/anchor-ambiguous-text': [
    {
      extension: 'tsx',
      invalid: 'export const a = <a href="/b">click here</a>;',
      valid: 'export const a = <a href="/b">Read the guide</a>;',
    },
  ],
  'react/button-has-type': [
    {
      extension: 'tsx',
      invalid: 'export const a = <button>b</button>;',
      valid: 'export const a = <button type="button">b</button>;',
    },
  ],
  'react/checked-requires-onchange-or-readonly': [
    {
      extension: 'tsx',
      invalid: 'export const a = <input checked type="checkbox" />;',
      valid: 'export const a = <input checked readOnly type="checkbox" />;',
    },
  ],
  'react/iframe-missing-sandbox': [
    {
      extension: 'tsx',
      invalid: 'export const a = <iframe src="/b" title="b" />;',
      valid: 'export const a = <iframe sandbox="" src="/b" title="b" />;',
    },
  ],
  'react/jsx-boolean-value': [
    {
      extension: 'tsx',
      invalid: 'export const a = <input disabled={true} />;',
      valid: 'export const a = <input disabled />;',
    },
  ],
  'react/jsx-curly-brace-presence': [
    {
      extension: 'tsx',
      invalid: "export const a = <p className={'b'}>c</p>;",
      valid: 'export const a = <p className="b">c</p>;',
    },
  ],
  'react/jsx-no-comment-textnodes': [
    {
      extension: 'tsx',
      invalid: 'export const a = <p>// b</p>;',
      valid: 'export const a = <p>{/* b */}c</p>;',
    },
  ],
  'react/jsx-no-constructed-context-values': [
    {
      extension: 'tsx',
      invalid:
        "import { createContext } from 'react';\n\nconst Theme = createContext({ dark: false });\n\nexport function A({ dark }: { dark: boolean }): React.JSX.Element {\n  return <Theme.Provider value={{ dark }}>b</Theme.Provider>;\n}",
      valid:
        "import { createContext, useMemo } from 'react';\n\nconst Theme = createContext({ dark: false });\n\nexport function A({ dark }: { dark: boolean }): React.JSX.Element {\n  const value = useMemo(() => ({ dark }), [dark]);\n\n  return <Theme.Provider value={value}>b</Theme.Provider>;\n}",
    },
  ],
  'react/jsx-no-script-url': [
    {
      extension: 'tsx',
      invalid: 'export const a = <a href="javascript:void(0)">b</a>;',
      valid: 'export const a = <a href="/b">b</a>;',
    },
  ],
  'react/jsx-no-target-blank': [
    {
      extension: 'tsx',
      invalid:
        'export const f = (b: string): React.JSX.Element => <a href={b} target="_blank">b</a>;',
      valid:
        'export const f = (b: string): React.JSX.Element => <a href={b} rel="noreferrer" target="_blank">b</a>;',
    },
  ],
  'react/jsx-no-useless-fragment': [
    {
      extension: 'tsx',
      invalid: 'export const a = <><p>b</p></>;',
      valid: 'export const a = <><p>b</p><p>c</p></>;',
    },
  ],
  'react/no-danger': [
    {
      extension: 'tsx',
      invalid:
        'export const f = (b: string): React.JSX.Element => <p dangerouslySetInnerHTML={{ __html: b }} />;',
      valid: 'export const f = (b: string): React.JSX.Element => <p>{b}</p>;',
    },
  ],
  'react/no-deriving-state-in-effects': [
    {
      extension: 'tsx',
      invalid:
        "import { useEffect, useState } from 'react';\n\nexport function A({ first, last }: { first: string; last: string }): React.JSX.Element {\n  const [full, setFull] = useState('');\n  useEffect(() => {\n    setFull(`${first} ${last}`);\n  }, [first, last]);\n\n  return <p>{full}</p>;\n}",
      valid:
        'export function A({ first, last }: { first: string; last: string }): React.JSX.Element {\n  const full = `${first} ${last}`;\n\n  return <p>{full}</p>;\n}',
    },
  ],
  'react/no-object-type-as-default-prop': [
    {
      extension: 'tsx',
      invalid:
        'export function A({ names = [] }: { names?: string[] }): React.JSX.Element {\n  return <p>{names.length}</p>;\n}',
      valid:
        'const NONE: string[] = [];\n\nexport function A({ names = NONE }: { names?: string[] }): React.JSX.Element {\n  return <p>{names.length}</p>;\n}',
    },
  ],
  'react/no-unstable-nested-components': [
    {
      extension: 'tsx',
      invalid:
        'export function A(): React.JSX.Element {\n  const Row = (): React.JSX.Element => <input />;\n\n  return <Row />;\n}',
      valid:
        'export function A(): React.JSX.Element {\n  return <Row />;\n}\n\nfunction Row(): React.JSX.Element {\n  return <input />;\n}',
    },
  ],
  'react/rules-of-hooks': [
    {
      extension: 'tsx',
      invalid:
        "import { useState } from 'react';\n\nexport function useFlag(on: boolean): boolean {\n  if (on) {\n    return useState(false)[0];\n  }\n\n  return false;\n}",
      valid:
        "import { useState } from 'react';\n\nexport function useFlag(): boolean {\n  return useState(false)[0];\n}",
    },
  ],
  'react/self-closing-comp': [
    {
      extension: 'tsx',
      invalid: 'export const a = <p></p>;',
      valid: 'export const a = <p />;',
    },
  ],
};
