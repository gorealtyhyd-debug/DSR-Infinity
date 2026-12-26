// Plain server-safe module (no "use client") so Server Components and static HTML
// always receive the real numeric Meta Pixel ID at build time.
export const META_PIXEL_ID = '2486593218814885';

export const META_PIXEL_NOSCRIPT_PAGEVIEW_SRC = `https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`;
export const META_PIXEL_NOSCRIPT_LEAD_SRC = `https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=Lead&noscript=1`;

export const META_PIXEL_BASE_SCRIPT = `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`;

export const META_PIXEL_LEAD_INLINE_SCRIPT = `(function(){
  try {
    var params = new URLSearchParams(window.location.search);
    var leadId = (params.get('lead_id') || '').trim();
    var unitType = (params.get('unit') || '').trim();
    var budget = (params.get('budget') || '').trim();
    var source = (params.get('source') || '').trim();
    var storageKey = leadId ? ('dsr_meta_lead_' + leadId) : 'dsr_meta_lead_default';
    var alreadyFired = false;
    try {
      if (window.sessionStorage && window.sessionStorage.getItem(storageKey) === '1') {
        alreadyFired = true;
      }
    } catch (e) {}
    if (alreadyFired) return;

    var eventId = leadId || ('dsr_lead_' + Date.now() + '_' + Math.random().toString(36).slice(2, 10));
    var payload = {
      content_name: 'DSR Infinity Kondapur Lead',
      content_category: 'Real Estate'
    };
    if (unitType) payload.unit_type = unitType;
    if (budget) payload.budget = budget;
    if (source) payload.lead_source = source;

    if (typeof fbq === 'function') {
      fbq('track', 'Lead', payload, { eventID: eventId });
      try {
        if (window.sessionStorage) {
          window.sessionStorage.setItem(storageKey, '1');
        }
      } catch (e) {}
    }
  } catch (e) {}
})();`;

export function generateLeadId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `lead_${crypto.randomUUID()}`;
  }
  return `lead_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}
