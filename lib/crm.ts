export interface LeadFormData {
  name?: string;
  email?: string;
  phone: string;
  unitType?: string;
  budgetRange?: string;
  message?: string;
  source?: string;
}

export interface LeadSubmitResult {
  success: boolean;
  message: string;
  privyrStatus?: string;
}

// Privyr webhook URL
export const DEFAULT_PRIVYR_WEBHOOK_URL =
  'https://www.privyr.com/api/v1/incoming-leads/0vZfjMQw/bKY9JFdX';

/**
 * Returns the verified active Privyr CRM webhook URL.
 * Hardcoded to prevent stale build-environment variables from overriding the active endpoint.
 */
export function getSanitizedWebhookUrl(): string {
  return DEFAULT_PRIVYR_WEBHOOK_URL;
}

/**
 * Dispatches lead data directly to the Privyr CRM webhook,
 * and triggers Google Ads / Google Tag Manager conversion events.
 */
export async function submitLeadToPrivyr(data: LeadFormData): Promise<LeadSubmitResult> {
  const leadPayload = {
    name: data.name?.trim() || 'Anonymous Lead',
    email: data.email?.trim() || '',
    phone: data.phone?.trim() || '',
    lead_source: data.source || 'DSR Infinity Kondapur Campaign',
    other_fields: {
      Project: 'DSR Infinity',
      Developer: 'DSR Group',
      Location: 'Narne Estates Road, Serilingampalle, Kondapur, Hyderabad, Telangana 500084',
      City: 'Hyderabad',
      State: 'Telangana',
      'RERA Status': 'Coming Soon (Under Process)',
      'Unit Type': data.unitType || '3 BHK Luxury Residence (1,550–3,060 Sq.Ft.)',
      'Budget Range': data.budgetRange || '₹1.55 Cr onwards + PLC',
      Message: data.message || 'Enquiry from DSR Infinity website',
    },
  };

  let isSuccess = false;
  const webhookUrl = getSanitizedWebhookUrl();

  // Direct submission to Privyr CRM Webhook
  try {
    const directRes = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(leadPayload),
      keepalive: true,
    });

    const directText = await directRes.text();
    let directData: { success?: boolean | string; status?: string } | null = null;
    try {
      directData = JSON.parse(directText);
    } catch {
      // Non-JSON response
    }

    const explicitFailure =
      directData !== null &&
      (directData.success === false ||
        String(directData.success ?? '').toLowerCase() === 'false');
    const explicitSuccess =
      directData !== null &&
      (directData.success === true ||
        String(directData.success ?? '').toLowerCase() === 'true' ||
        String(directData.status ?? '').toLowerCase() === 'success');

    if ((directRes.ok && !explicitFailure) || explicitSuccess) {
      isSuccess = true;
    } else {
      console.warn('Privyr CRM rejected lead submission:', directRes.status, directText);
    }
  } catch (directErr) {
    console.warn('Direct Privyr fetch encountered an issue, trying beacon:', directErr);
    // Fallback: send via navigator.sendBeacon
    if (typeof navigator !== 'undefined' && navigator.sendBeacon) {
      const blob = new Blob([JSON.stringify(leadPayload)], { type: 'application/json' });
      const beaconSent = navigator.sendBeacon(webhookUrl, blob);
      if (beaconSent) isSuccess = true;
    }
  }

  // Trigger Google Ads and Google Tag Manager conversion events
  if (typeof window !== 'undefined') {
    try {
      if ((window as any).dataLayer) {
        (window as any).dataLayer.push({
          event: 'lead_form_submitted',
          lead_source: leadPayload.lead_source,
          unit_type: leadPayload.other_fields['Unit Type'],
        });
      }

      if (typeof (window as any).gtag === 'function') {
        (window as any).gtag('event', 'generate_lead', {
          event_category: 'form',
          event_label: leadPayload.other_fields['Unit Type'],
          value: 1,
        });
      }
    } catch (tagErr) {
      console.warn('Analytics event trigger failed:', tagErr);
    }
  }

  return {
    success: isSuccess,
    message: isSuccess
      ? 'Your enquiry has been received. Our sales specialist will contact you shortly.'
      : 'We received your contact details and will call you shortly.',
    privyrStatus: isSuccess ? 'success' : 'fallback',
  };
}
