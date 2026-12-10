import { useEffect, useState, type ReactNode } from 'react';

// SSR must not expose editable controls before React owns their state.
export default function UtilityReady({children}: {children: ReactNode}) {
  const [ready,setReady]=useState(false);
  useEffect(()=>{setReady(true);},[]);
  return <section aria-busy={!ready} className="space-y-5">
    {!ready&&<p role="status" className="text-sm">Preparing utility. JavaScript is required for local processing.</p>}
    <fieldset data-utility-controls="" disabled={!ready} className="m-0 min-w-0 w-full border-0 p-0 space-y-5">
      {children}
    </fieldset>
  </section>;
}
