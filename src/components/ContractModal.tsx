import React from 'react';
import { X, Printer, Copy, Check } from 'lucide-react';
import { ClientLead } from '../types';

interface ContractModalProps {
  lead: ClientLead;
  onClose: () => void;
}

export const ContractModal: React.FC<ContractModalProps> = ({ lead, onClose }) => {
  const [copied, setCopied] = React.useState(false);
  const agreementDate = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const agreementText = `
FREELANCE DIGITAL SERVICES AGREEMENT

Date: ${agreementDate}
Client: ${lead.businessName} (Contact: ${lead.contactPerson || 'Authorized Representative'})
Service Provider: Growth Partner Freelance Specialist

1. SCOPE OF WORK:
Service Provider agrees to deliver the following scope of services for the Client:
- Service: ${lead.offeredService || 'Monthly Content Creation & Growth Retainer'}
- Turnaround Time: Deliverables provided in weekly batches.
- Revisions: Up to 2 rounds of minor revisions per deliverable batch.

2. COMPENSATION & PAYMENT TERMS:
- Total Agreed Retainer Fee: ₹${lead.dealValue.toLocaleString('en-IN')} (One Month Retainer).
- 50% Advance Deposit due prior to work commencement (₹${(lead.dealValue * 0.5).toLocaleString('en-IN')}).
- Remaining 50% due at the end of the 30-day term upon final deliverable handoff.

3. INTELLECTUAL PROPERTY:
Upon full receipt of payment, all creative assets and deliverables become the exclusive property of the Client.

4. CONFIDENTIALITY & NON-DISCLOSURE:
Both parties agree to treat all business data, customer numbers, and internal strategies as strictly confidential.

5. TERMINATION:
Either party may terminate the monthly agreement by giving 7 days written notice via WhatsApp or Email.

Signed & Acknowledged,
Client: ${lead.businessName}
Service Provider: ____________________
`;

  const handleCopy = () => {
    navigator.clipboard.writeText(agreementText.trim());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 overflow-y-auto backdrop-blur-sm">
      <div className="bg-zinc-900 border border-zinc-700 rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              1-Page Client Contract / Agreement
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied Text!' : 'Copy Agreement'}</span>
            </button>
            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Contract Paper Box */}
        <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-800 font-mono text-xs text-zinc-300 whitespace-pre-wrap leading-relaxed">
          {agreementText.trim()}
        </div>

        <div className="text-[11px] text-zinc-500 italic">
          💡 Send this agreement before collecting payment to establish 100% professional credibility.
        </div>

      </div>
    </div>
  );
};
