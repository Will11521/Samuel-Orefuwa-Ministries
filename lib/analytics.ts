export type PageViewPayload = {
  path: string;
  search?: string | null;
};

export interface AnalyticsClient {
  pageview: (payload: PageViewPayload) => void;
}

const analyticsClient: AnalyticsClient = {
  pageview: (payload) => {
    if (process.env.NODE_ENV !== "production") {
      console.debug("[analytics] pageview", payload);
    }
    // Hook for GA4 or any other provider can be added here later.
  },
};

export function pageview(payload: PageViewPayload) {
  analyticsClient.pageview(payload);
}
