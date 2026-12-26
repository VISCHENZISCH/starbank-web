import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Faux tant que le JavaScript n'est pas prêt : un formulaire envoyé avant partirait sans contrôle, en rechargeant la page. */
export const useHydrated = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
