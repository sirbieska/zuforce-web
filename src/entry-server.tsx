import React from 'react';
import {prerenderToNodeStream} from 'react-dom/static';
import App from './App';

// Renderuje podstronę do HTML przy budowaniu. prerender czeka na komponenty
// ładowane leniwie (lazy), więc w wyniku jest pełna treść, a nie „Ładowanie…”.
export async function render(path: string): Promise<string> {
  const {prelude} = await prerenderToNodeStream(<React.StrictMode><App path={path}/></React.StrictMode>);
  const decoder = new TextDecoder();
  let html = '';
  for await (const chunk of prelude as AsyncIterable<string | Uint8Array>) html += typeof chunk === 'string' ? chunk : decoder.decode(chunk, {stream: true});
  return html + decoder.decode();
}

export {company, faq, packages, missingLegalFields} from './company';
export {landings} from './landings';
export {auditFaq} from './auditContent';
export {cases} from './cases';
export {posts, author} from './blog';
