import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

const getSessionId = (): string => {
  let sessionId = sessionStorage.getItem("analytics_session_id");
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    sessionStorage.setItem("analytics_session_id", sessionId);
  }
  return sessionId;
};

export function usePageTracking() {
  const location = useLocation();
  const hasTracked = useRef<Set<string>>(new Set());

  useEffect(() => {
    const trackPageView = async () => {
      const pageKey = `${location.pathname}${location.search}`;
      
      // Only track each page once per session to avoid duplicates on re-renders
      if (hasTracked.current.has(pageKey)) {
        return;
      }
      hasTracked.current.add(pageKey);

      try {
        await supabase.functions.invoke("track-pageview", {
          body: {
            page_path: location.pathname + location.search,
            referrer: document.referrer || null,
            user_agent: navigator.userAgent,
            session_id: getSessionId(),
          },
        });
      } catch (error) {
        // Silently fail - don't interrupt user experience for analytics
        console.debug("Analytics tracking failed:", error);
      }
    };

    trackPageView();
  }, [location.pathname, location.search]);
}
