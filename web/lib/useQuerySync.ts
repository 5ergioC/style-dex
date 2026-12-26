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
    // Passing Next's own history state keeps its router out of this. With any other state it treats the call as a
    // navigation and runs a view transition, during which React ignores events: quick typing or choices were lost.
    window.history.replaceState(window.history.state, "", `${search ? `?${search}` : pathname}${hash}`);
  }, [search]);
}
