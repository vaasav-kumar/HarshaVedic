import { useEffect } from "react";
import { useLocation } from "react-router";
import { trackPageView } from "../analytics";

/** Sends Firebase page_view on every client-side route change. */
export function AnalyticsPageViews() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    trackPageView(`${pathname}${search}`);
  }, [pathname, search]);

  return null;
}
