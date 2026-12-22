export const onlineBankingUrl =
  process.env.NEXT_PUBLIC_ONLINE_BANKING_URL || "/espace-client/";

/** When the online services open: the unavailable pages count down to it, in the browser. */
export const servicesOpenAt =
  process.env.NEXT_PUBLIC_SERVICES_OPEN_AT || "2026-12-22T22:45:00+01:00";
