'use client';
import { useEffect } from 'react';

export default function ThankYouTracker() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      // 1. Google Tag Manager / DataLayer Conversion Push
      const dataLayer = ((window as any).dataLayer = (window as any).dataLayer || []);
      dataLayer.push({
        event: 'thank_you_conversion',
        page_location: window.location.href,
        page_title: document.title,
        project: 'DSR Infinity Kondapur',
      });

      // 2. Google Ads Global Tag (gtag) Lead Conversion Event
      if (typeof (window as any).gtag === 'function') {
        (window as any).gtag('event', 'conversion', {
          event_category: 'Lead',
          event_label: 'DSR Infinity Enquiry Form',
          value: 1,
        });
      }
    } catch (err) {
      console.warn('Analytics conversion event trigger error:', err);
    }
  }, []);

  return null;
}
