'use client';
import { useEnquiry } from './EnquiryProvider';

export default function EnquireButton({ className = 'btn-dark', context = 'Enquiry', unit, children }: { className?: string; context?: string; unit?: string; children: React.ReactNode }) {
  const { open } = useEnquiry();
  return <button type="button" className={className} onClick={() => open(context, unit)}>{children}</button>;
}
