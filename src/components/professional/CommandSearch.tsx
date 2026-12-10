"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const CommandPalette = dynamic(() => import("./CommandPalette").then(module => module.CommandPalette), { ssr: false });

export function CommandSearch() {
  const [invocation, setInvocation] = useState(0);

  useEffect(() => {
    function open() {
      setInvocation(count => count + 1);
    }

    function shortcut(event: KeyboardEvent) {
      if (!(event.metaKey || event.ctrlKey) || event.altKey || event.key.toLowerCase() !== "k") return;
      event.preventDefault();
      if (!event.repeat) open();
    }

    window.addEventListener("keydown", shortcut);
    window.addEventListener("basu:search", open);
    return () => {
      window.removeEventListener("keydown", shortcut);
      window.removeEventListener("basu:search", open);
    };
  }, []);

  return invocation > 0 ? <CommandPalette invocation={invocation} /> : null;
}
