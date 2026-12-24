"use client";

import { useEffect, useRef } from "react";

/**
 * Mirrors a component's state into the URL query (so a filtered view can be shared), keeping the #hash.
 * The first run is skipped: on mount the state is still empty while the component restores it from the
 * URL, and writing then would briefly strip the query the page was opened with.
 */
export function useQuerySync(search: string) {
  const mounted = useRef(false);
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    const { pathname, hash } = window.location;
    window.history.replaceState(null, "", `${search ? `?${search}` : pathname}${hash}`);
  }, [search]);
}
