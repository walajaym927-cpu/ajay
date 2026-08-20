import React, { useRef } from 'react';
import { X, Printer, IndianRupee, Download } from 'lucide-react';
import { ClientLead } from '../types';

interface InvoiceModalProps {
  lead: ClientLead;
  onClose: () => void;
}

export const InvoiceModal: React.FC<InvoiceModalProps> = ({ lead, onClose }) => {
  const invoiceDate = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  const invoiceNumber = `INV-${Math.floor(1000 + Math.random() * 9000)}`;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 overflow-y-auto backdrop-blur-sm">
      <div className="bg-zinc-900 border border-zinc-700 rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        
        {/* Header Controls */}
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              Tax Invoice / Bill
            </span>
            <span className="text-xs text-zinc-400 font-mono">#{invoiceNumber}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Invoice Paper Area */}
        <div className="bg-white text-zinc-900 p-6 sm:p-8 rounded-xl shadow-md space-y-6 font-sans">
          
          <div className="flex justify-between items-start border-b border-zinc-200 pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-zinc-900 tracking-tight">DIGITAL SERVICES INVOICE</h2>
              <p className="text-xs text-zinc-500 mt-0.5">Freelance Creator & Agency Retainer</p>
            </div>
            <div className="text-right text-xs text-zinc-600 space-y-0.5">
              <div className="font-bold text-zinc-800">Invoice: #{invoiceNumber}</div>
              <div>Date: {invoiceDate}</div>
              <div>Due: On Receipt / Net 7</div>
            </div>
          </div>

          {/* Billed To */}
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <div className="font-bold text-zinc-500 uppercase tracking-wider mb-1">Billed To (Client):</div>
              <div className="font-bold text-zinc-900 text-sm">{lead.businessName}</div>
              <div className="text-zinc-600">Attn: {lead.contactPerson || 'Business Owner'}</div>
              <div className="text-zinc-600">Contact: {lead.phoneOrHandle}</div>
              <div className="text-zinc-600">Industry: {lead.niche}</div>
            </div>

            <div>
              <div className="font-bold text-zinc-500 uppercase tracking-wider mb-1">Service Provider:</div>
              <div className="font-bold text-zinc-900 text-sm">Growth Partner Services</div>
              <div className="text-zinc-600">Payment Mode: UPI / IMPS / Bank Transfer</div>
              <div className="text-zinc-600">Status: {lead.paidAmount >= lead.dealValue ? 'PAID IN FULL' : lead.paidAmount > 0 ? 'PARTIALLY PAID' : 'PAYMENT DUE'}</div>
            </div>
          </div>

          {/* Line Items Table */}
          <div className="border border-zinc-200 rounded-lg overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-100 border-b border-zinc-200 text-zinc-700 uppercase">
                <tr>
                  <th className="py-2.5 px-3 font-bold">Description</th>
                  <th className="py-2.5 px-3 font-bold text-right">Qty / Term</th>
                  <th className="py-2.5 px-3 font-bold text-right">Amount (INR)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                <tr>
                  <td className="py-3 px-3">
                    <div className="font-bold text-zinc-900">{lead.offeredService || 'Monthly Digital Retainer'}</div>
                    <div className="text-zinc-500 text-[11px]">Includes high-retention content creation, distribution, and monthly reporting.</div>
                  </td>
                  <td className="py-3 px-3 text-right">1 Month</td>
                  <td className="py-3 px-3 text-right font-semibold">₹{lead.dealValue.toLocaleString('en-IN')}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Totals */}
          <div className="flex justify-end">
            <div className="w-64 space-y-1.5 text-xs">
              <div className="flex justify-between text-zinc-600">
                <span>Subtotal:</span>
                <span>₹{lead.dealValue.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-zinc-600">
                <span>GST (0% / Exempt):</span>
                <span>₹0</span>
              </div>
              <div className="flex justify-between text-zinc-600">
                <span>Amount Paid:</span>
                <span className="text-emerald-600 font-semibold">- ₹{lead.paidAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between font-bold text-zinc-900 text-sm pt-2 border-t border-zinc-200">
                <span>Total Balance Due:</span>
                <span className="text-emerald-700">₹{(lead.dealValue - lead.paidAmount).toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          <div className="border-t border-zinc-200 pt-3 text-[11px] text-zinc-500 text-center">
            Thank you for your business! Please transfer the balance amount via UPI to confirm delivery schedule.
          </div>

        </div>

      </div>
    </div>
  );
};
