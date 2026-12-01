import { on } from "@zayne-labs/toolkit-core";
import { useSyncExternalStore } from "react";

const useIsMobile = (options?: { enable?: boolean; mobileBreakpoint?: number }) => {
	const { enable = true, mobileBreakpoint = 768 } = options ?? {};

	const query = `(max-width: ${mobileBreakpoint - 1}px)`;

	return useSyncExternalStore(
		(onStoreChange) => {
			if (!enable) {
				return () => {};
			}

			return on(window.matchMedia(query), "change", onStoreChange);
		},
		() => enable && window.matchMedia(query).matches,
		() => false
	);
};

export { useIsMobile };
