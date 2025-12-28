import { useEffect, useCallback } from 'react';

declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer: any[];
  }
}

// Store campaign data in session storage for attribution
const STORAGE_KEYS = {
  GCLID: 'gads_gclid',
  UTM_SOURCE: 'gads_utm_source',
  UTM_MEDIUM: 'gads_utm_medium',
  UTM_CAMPAIGN: 'gads_utm_campaign',
  UTM_TERM: 'gads_utm_term',
  UTM_CONTENT: 'gads_utm_content',
  LANDING_PAGE: 'gads_landing_page',
  LANDING_TIME: 'gads_landing_time',
};

interface CampaignData {
  gclid: string | null;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  utmTerm: string | null;
  utmContent: string | null;
  landingPage: string | null;
  landingTime: string | null;
}

export const useGoogleAds = () => {
  // Capture and store GCLID and UTM parameters on mount
  useEffect(() => {
    captureUrlParameters();
    initializeGoogleAds();
  }, []);

  const captureUrlParameters = () => {
    if (typeof window === 'undefined') return;

    const params = new URLSearchParams(window.location.search);
    
    // Capture GCLID (Google Click ID) - crucial for conversion tracking
    const gclid = params.get('gclid');
    if (gclid) {
      sessionStorage.setItem(STORAGE_KEYS.GCLID, gclid);
      // Also set as cookie for cross-session tracking (90 days)
      document.cookie = `_gclid=${gclid}; max-age=7776000; path=/; SameSite=Lax`;
    }

    // Capture UTM parameters
    const utmParams = {
      utm_source: params.get('utm_source'),
      utm_medium: params.get('utm_medium'),
      utm_campaign: params.get('utm_campaign'),
      utm_term: params.get('utm_term'),
      utm_content: params.get('utm_content'),
    };

    // Store UTM params if any exist
    if (utmParams.utm_source) sessionStorage.setItem(STORAGE_KEYS.UTM_SOURCE, utmParams.utm_source);
    if (utmParams.utm_medium) sessionStorage.setItem(STORAGE_KEYS.UTM_MEDIUM, utmParams.utm_medium);
    if (utmParams.utm_campaign) sessionStorage.setItem(STORAGE_KEYS.UTM_CAMPAIGN, utmParams.utm_campaign);
    if (utmParams.utm_term) sessionStorage.setItem(STORAGE_KEYS.UTM_TERM, utmParams.utm_term);
    if (utmParams.utm_content) sessionStorage.setItem(STORAGE_KEYS.UTM_CONTENT, utmParams.utm_content);

    // Store landing page info (only on first visit)
    if (!sessionStorage.getItem(STORAGE_KEYS.LANDING_PAGE)) {
      sessionStorage.setItem(STORAGE_KEYS.LANDING_PAGE, window.location.pathname);
      sessionStorage.setItem(STORAGE_KEYS.LANDING_TIME, new Date().toISOString());
    }
  };

  const initializeGoogleAds = () => {
    // Check if already initialized
    if (window.gtag) return;

    // Initialize dataLayer
    window.dataLayer = window.dataLayer || [];
    window.gtag = function() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());

    // Load Google Ads script - Replace AW-CONVERSION_ID with your actual ID
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=AW-CONVERSION_ID';
    document.head.appendChild(script);

    // Configure with your conversion ID
    window.gtag('config', 'AW-CONVERSION_ID', {
      send_page_view: true,
    });
  };

  // Get all stored campaign data
  const getCampaignData = useCallback((): CampaignData => {
    if (typeof window === 'undefined') {
      return {
        gclid: null,
        utmSource: null,
        utmMedium: null,
        utmCampaign: null,
        utmTerm: null,
        utmContent: null,
        landingPage: null,
        landingTime: null,
      };
    }

    return {
      gclid: sessionStorage.getItem(STORAGE_KEYS.GCLID) || getCookie('_gclid'),
      utmSource: sessionStorage.getItem(STORAGE_KEYS.UTM_SOURCE),
      utmMedium: sessionStorage.getItem(STORAGE_KEYS.UTM_MEDIUM),
      utmCampaign: sessionStorage.getItem(STORAGE_KEYS.UTM_CAMPAIGN),
      utmTerm: sessionStorage.getItem(STORAGE_KEYS.UTM_TERM),
      utmContent: sessionStorage.getItem(STORAGE_KEYS.UTM_CONTENT),
      landingPage: sessionStorage.getItem(STORAGE_KEYS.LANDING_PAGE),
      landingTime: sessionStorage.getItem(STORAGE_KEYS.LANDING_TIME),
    };
  }, []);

  // Helper to get cookie value
  const getCookie = (name: string): string | null => {
    const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
    return match ? match[2] : null;
  };

  // Track conversion with campaign data
  const trackConversion = useCallback((action: string, value?: number, currency = 'INR') => {
    if (typeof window === 'undefined' || !window.gtag) return;

    const campaignData = getCampaignData();
    const transactionId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    // Send conversion event
    window.gtag('event', 'conversion', {
      send_to: 'AW-CONVERSION_ID/CONVERSION_LABEL',
      value: value,
      currency: currency,
      transaction_id: transactionId,
    });

    // Send custom event with full attribution data
    window.gtag('event', action, {
      event_category: 'engagement',
      event_label: action,
      value: value,
      currency: currency,
      transaction_id: transactionId,
      gclid: campaignData.gclid,
      utm_source: campaignData.utmSource,
      utm_medium: campaignData.utmMedium,
      utm_campaign: campaignData.utmCampaign,
      utm_term: campaignData.utmTerm,
      page_location: window.location.href,
      page_referrer: document.referrer,
    });

    console.log('Conversion tracked:', { action, value, transactionId, campaignData });
  }, [getCampaignData]);

  // Track phone call with attribution
  const trackPhoneCall = useCallback((serviceType?: string) => {
    trackConversion('phone_call', undefined, 'INR');
    
    // Also send as phone call conversion
    if (window.gtag) {
      window.gtag('event', 'conversion', {
        send_to: 'AW-CONVERSION_ID/PHONE_CALL_LABEL',
        event_callback: () => {
          console.log('Phone call conversion tracked:', serviceType);
        }
      });
    }
  }, [trackConversion]);

  // Track WhatsApp click with attribution
  const trackWhatsAppClick = useCallback((serviceType?: string, price?: number) => {
    trackConversion('whatsapp_click', price, 'INR');
    
    // WhatsApp is a lead event
    if (window.gtag) {
      window.gtag('event', 'generate_lead', {
        currency: 'INR',
        value: price || 0,
        lead_source: 'whatsapp',
        service_type: serviceType,
      });
    }
  }, [trackConversion]);

  // Track service booking
  const trackServiceBooking = useCallback((serviceName: string, price: number) => {
    trackConversion('service_booking', price, 'INR');
    
    // Send as purchase/booking event
    if (window.gtag) {
      window.gtag('event', 'purchase', {
        transaction_id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        value: price,
        currency: 'INR',
        items: [{
          item_name: serviceName,
          price: price,
          quantity: 1,
        }],
      });
    }
  }, [trackConversion]);

  // Track page view with campaign data
  const trackPageView = useCallback((pageName: string) => {
    if (window.gtag) {
      const campaignData = getCampaignData();
      window.gtag('event', 'page_view', {
        page_title: pageName,
        page_location: window.location.href,
        page_path: window.location.pathname,
        ...campaignData,
      });
    }
  }, [getCampaignData]);

  return {
    trackConversion,
    trackPhoneCall,
    trackWhatsAppClick,
    trackServiceBooking,
    trackPageView,
    getCampaignData,
  };
};
