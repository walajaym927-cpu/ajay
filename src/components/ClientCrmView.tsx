import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  Users, 
  Plus, 
  IndianRupee, 
  Phone, 
  MessageSquare, 
  FileText, 
  CheckCircle2, 
  Trash2, 
  Edit3, 
  Filter, 
  ExternalLink,
  Receipt,
  FileCheck2,
  TrendingUp,
  Search
} from 'lucide-react';
import { ClientLead, LanguageMode } from '../types';
import { InvoiceModal } from './InvoiceModal';
import { ContractModal } from './ContractModal';

interface ClientCrmViewProps {
  language: LanguageMode;
  leads: ClientLead[];
  onAddLead: (lead: Omit<ClientLead, 'id'>) => void;
  onUpdateLead: (id: string, updates: Partial<ClientLead>) => void;
  onDeleteLead: (id: string) => void;
  totalEarnings: number;
  targetGoal: number;
}

export const ClientCrmView: React.FC<ClientCrmViewProps> = ({
  language,
  leads,
  onAddLead,
  onUpdateLead,
  onDeleteLead,
  totalEarnings,
  targetGoal,
}) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedLeadForInvoice, setSelectedLeadForInvoice] = useState<ClientLead | null>(null);
  const [selectedLeadForContract, setSelectedLeadForContract] = useState<ClientLead | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // New Lead Form State
  const [businessName, setBusinessName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [niche, setNiche] = useState('Dental Clinic / Doctor');
  const [channel, setChannel] = useState<ClientLead['channel']>('WhatsApp');
  const [phoneOrHandle, setPhoneOrHandle] = useState('');
  const [offeredService, setOfferedService] = useState('20 High-Retention Reels + GMB Setup');
  const [dealValue, setDealValue] = useState<number>(25000);
  const [paidAmount, setPaidAmount] = useState<number>(0);
  const [status, setStatus] = useState<ClientLead['status']>('Identified');
  const [notes, setNotes] = useState('');

  const handleCreateLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName.trim()) return;

    onAddLead({
      businessName,
      contactPerson,
      niche,
      channel,
      phoneOrHandle,
      offeredService,
      dealValue: Number(dealValue) || 0,
      paidAmount: Number(paidAmount) || 0,
      status,
      notes,
      lastContactDate: new Date().toISOString().split('T')[0],
    });

    if (status === 'Closed & Paid' || paidAmount > 0) {
      confetti({ particleCount: 50, spread: 70 });
    }

    // Reset Form
    setBusinessName('');
    setContactPerson('');
    setPhoneOrHandle('');
    setNotes('');
    setPaidAmount(0);
    setIsAddModalOpen(false);
  };

  const handleStatusChange = (lead: ClientLead, newStatus: ClientLead['status']) => {
    const wasClosed = lead.status === 'Closed & Paid';
    let newPaid = lead.paidAmount;
    if (newStatus === 'Closed & Paid' && lead.paidAmount === 0) {
      newPaid = lead.dealValue; // Auto mark full deal value as paid
      confetti({ particleCount: 60, spread: 80, origin: { y: 0.7 } });
    }

    onUpdateLead(lead.id, { status: newStatus, paidAmount: newPaid });
  };

  const filteredLeads = leads.filter((lead) => {
    const matchStatus = filterStatus === 'all' || lead.status === filterStatus;
    const matchSearch =
      lead.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.contactPerson.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.niche.toLowerCase().includes(searchQuery.toLowerCase());
    return matchStatus && matchSearch;
  });

  const remainingGap = Math.max(0, targetGoal - totalEarnings);
  const closedCount = leads.filter((l) => l.status === 'Closed & Paid').length;

  return (
    <div className="space-y-8 pb-16">
      
      {/* Header & Revenue Progress Stats */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
              <Users className="w-3.5 h-3.5" />
              <span>Outreach Pipeline & Revenue Tracker</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-zinc-100">
              {language === 'hindi' ? 'क्लाइंट पाइपलाइन और रेवेन्यू CRM' : 'Client Outreach CRM & Revenue Tracker'}
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400">
              {language === 'hindi' 
                ? 'अपने सभी संभावित क्लाइंट्स को ट्रैक करें, इनवॉइस भेजें और 1 लाख का लक्ष्य पूरा करें।' 
                : 'Track prospects from first DM to signed contract and collected retainer.'}
            </p>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-zinc-950 font-bold text-xs shadow-md transition-all active:scale-[0.98]"
          >
            <Plus className="w-4 h-4" />
            <span>+ Add New Lead / Prospect</span>
          </button>
        </div>

        {/* 3 Metric Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          
          <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800 space-y-1">
            <div className="text-xs text-zinc-400 flex items-center justify-between">
              <span>Total Revenue Closed</span>
              <IndianRupee className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <div className="text-2xl font-bold text-emerald-400">
              ₹{totalEarnings.toLocaleString('en-IN')}
            </div>
            <div className="text-[11px] text-zinc-500">
              {closedCount} Paying Clients Active
            </div>
          </div>

          <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800 space-y-1">
            <div className="text-xs text-zinc-400 flex items-center justify-between">
              <span>Remaining to ₹1 Lakh Goal</span>
              <TrendingUp className="w-3.5 h-3.5 text-zinc-400" />
            </div>
            <div className="text-2xl font-bold text-zinc-100">
              ₹{remainingGap.toLocaleString('en-IN')}
            </div>
            <div className="text-[11px] text-zinc-500">
              Need ~{Math.ceil(remainingGap / 25000)} more clients @ ₹25,000
            </div>
          </div>

          <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800 space-y-1">
            <div className="text-xs text-zinc-400 flex items-center justify-between">
              <span>Pipeline Leads Total</span>
              <Users className="w-3.5 h-3.5 text-zinc-400" />
            </div>
            <div className="text-2xl font-bold text-zinc-100">
              {leads.length} Leads
            </div>
            <div className="text-[11px] text-zinc-500">
              {leads.filter((l) => l.status === 'Discovery Call' || l.status === 'Replied / Free Sample').length} Active Conversations
            </div>
          </div>

        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-zinc-900/60 p-3 rounded-xl border border-zinc-800">
        
        {/* Search */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search business name, contact, niche..."
            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-9 pr-3 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500"
          />
        </div>

        {/* Status Filter */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-zinc-500 shrink-0">Stage:</span>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-zinc-200 text-xs focus:outline-none focus:border-emerald-500"
          >
            <option value="all">All Stages ({leads.length})</option>
            <option value="Identified">Identified</option>
            <option value="Outreach Sent">Outreach Sent</option>
            <option value="Replied / Free Sample">Replied / Free Sample</option>
            <option value="Discovery Call">Discovery Call</option>
            <option value="Proposal Sent">Proposal Sent</option>
            <option value="Closed & Paid">Closed & Paid</option>
            <option value="Lost">Lost</option>
          </select>
        </div>

      </div>

      {/* Leads Table / Card List */}
      {filteredLeads.length === 0 ? (
        <div className="p-12 text-center bg-zinc-900/40 border border-dashed border-zinc-800 rounded-2xl space-y-3">
          <Users className="w-8 h-8 text-zinc-600 mx-auto" />
          <div className="text-zinc-300 font-semibold text-sm">No leads found in this filter</div>
          <p className="text-xs text-zinc-500 max-w-sm mx-auto">
            Click "+ Add New Lead" above or add 30 businesses from Google Maps to start filling your pipeline!
          </p>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add First Prospect</span>
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredLeads.map((lead) => {
            const cleanPhone = lead.phoneOrHandle.replace(/[^0-9]/g, '');
            const whatsappUrl = cleanPhone ? `https://wa.me/91${cleanPhone}` : null;

            return (
              <div
                key={lead.id}
                className="p-4 sm:p-5 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-all space-y-3 shadow-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  
                  {/* Lead Info */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-zinc-100">
                        {lead.businessName}
                      </h3>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700">
                        {lead.niche}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400">
                      {lead.contactPerson && (
                        <span>Attn: <strong className="text-zinc-300">{lead.contactPerson}</strong></span>
                      )}
                      <span>via <strong>{lead.channel}</strong> ({lead.phoneOrHandle || 'No handle'})</span>
                    </div>
                  </div>

                  {/* Deal Value & Stage Selector */}
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-xs font-bold text-emerald-400">
                        ₹{lead.dealValue.toLocaleString('en-IN')}
                      </div>
                      <div className="text-[10px] text-zinc-500">
                        Paid: ₹{lead.paidAmount.toLocaleString('en-IN')}
                      </div>
                    </div>

                    <select
                      value={lead.status}
                      onChange={(e) => handleStatusChange(lead, e.target.value as any)}
                      className={`text-xs font-semibold px-2.5 py-1.5 rounded-lg border focus:outline-none transition-all ${
                        lead.status === 'Closed & Paid'
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                          : lead.status === 'Discovery Call'
                          ? 'bg-blue-500/20 text-blue-300 border-blue-500/40'
                          : lead.status === 'Replied / Free Sample'
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                          : 'bg-zinc-950 text-zinc-300 border-zinc-800'
                      }`}
                    >
                      <option value="Identified">1. Identified</option>
                      <option value="Outreach Sent">2. Outreach Sent</option>
                      <option value="Replied / Free Sample">3. Replied / Free Sample</option>
                      <option value="Discovery Call">4. Discovery Call</option>
                      <option value="Proposal Sent">5. Proposal Sent</option>
                      <option value="Closed & Paid">6. Closed & Paid (Won! 🎉)</option>
                      <option value="Lost">Lost</option>
                    </select>
                  </div>

                </div>

                {/* Service and Notes */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-2 border-t border-zinc-800/80 text-xs">
                  <div className="text-zinc-400">
                    <span className="text-zinc-500">Offer:</span> {lead.offeredService || 'Standard Retainer'}
                    {lead.notes && <span className="ml-2 text-zinc-400 italic">• "{lead.notes}"</span>}
                  </div>

                  {/* Actions (WhatsApp, Invoice, Contract, Delete) */}
                  <div className="flex items-center gap-2 shrink-0">
                    {whatsappUrl && (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-950/40 border border-emerald-800/40 hover:bg-emerald-900/40 text-emerald-300 text-xs font-medium transition-colors"
                        title="Open WhatsApp Chat"
                      >
                        <MessageSquare className="w-3 h-3" />
                        <span>Chat WhatsApp</span>
                      </a>
                    )}

                    <button
                      onClick={() => setSelectedLeadForInvoice(lead)}
                      className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs transition-colors"
                      title="Create Printable Invoice"
                    >
                      <Receipt className="w-3 h-3" />
                      <span>Invoice</span>
                    </button>

                    <button
                      onClick={() => setSelectedLeadForContract(lead)}
                      className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs transition-colors"
                      title="Create 1-Page Contract"
                    >
                      <FileCheck2 className="w-3 h-3" />
                      <span>Contract</span>
                    </button>

                    <button
                      onClick={() => {
                        if (window.confirm(`Delete ${lead.businessName}?`)) {
                          onDeleteLead(lead.id);
                        }
                      }}
                      className="p-1 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-zinc-800 transition-colors"
                      title="Delete Lead"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Add Lead Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 overflow-y-auto backdrop-blur-sm">
          <div className="bg-zinc-900 border border-zinc-700 rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <h3 className="text-base font-bold text-zinc-100 flex items-center gap-2">
                <Plus className="w-4 h-4 text-emerald-400" />
                Add New Prospect to Pipeline
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-zinc-400 hover:text-zinc-100 text-xs"
              >
                Cancel
              </button>
            </div>

            <form onSubmit={handleCreateLead} className="space-y-4 text-xs">
              
              <div className="space-y-1.5">
                <label className="text-zinc-300 font-medium">Business / Client Name *</label>
                <input
                  type="text"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. Apex Dental Care, FitClub Gym, Creator Rahul"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-zinc-100 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-zinc-300 font-medium">Contact Person</label>
                  <input
                    type="text"
                    value={contactPerson}
                    onChange={(e) => setContactPerson(e.target.value)}
                    placeholder="e.g. Dr. Verma, Rahul"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-zinc-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-zinc-300 font-medium">Niche / Category</label>
                  <input
                    type="text"
                    value={niche}
                    onChange={(e) => setNiche(e.target.value)}
                    placeholder="e.g. Real Estate, Fitness, Doctor"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-zinc-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-zinc-300 font-medium">Channel</label>
                  <select
                    value={channel}
                    onChange={(e) => setChannel(e.target.value as any)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-zinc-100 focus:outline-none focus:border-emerald-500"
                  >
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="Instagram">Instagram DM</option>
                    <option value="LinkedIn">LinkedIn</option>
                    <option value="Cold Call">Phone / Cold Call</option>
                    <option value="Cold Email">Cold Email</option>
                    <option value="In-Person">In-Person Visit</option>
                    <option value="Referral">Referral</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-zinc-300 font-medium">Phone Number / Handle</label>
                  <input
                    type="text"
                    value={phoneOrHandle}
                    onChange={(e) => setPhoneOrHandle(e.target.value)}
                    placeholder="e.g. 9876543210 or @handle"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-zinc-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-zinc-300 font-medium">Quoted Deal Value (INR)</label>
                  <input
                    type="number"
                    value={dealValue}
                    onChange={(e) => setDealValue(Number(e.target.value))}
                    step={1000}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-zinc-100 focus:outline-none focus:border-emerald-500 font-mono"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-zinc-300 font-medium">Initial Pipeline Stage</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-zinc-100 focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Identified">Identified</option>
                    <option value="Outreach Sent">Outreach Sent</option>
                    <option value="Replied / Free Sample">Replied / Free Sample</option>
                    <option value="Discovery Call">Discovery Call</option>
                    <option value="Closed & Paid">Closed & Paid</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-zinc-300 font-medium">Notes & Next Action</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Sent sample reel on Tuesday, scheduled phone call for Friday 4 PM..."
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-zinc-100 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-medium text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-zinc-950 font-bold text-xs shadow-md"
                >
                  Save to Pipeline
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* Invoice Modal */}
      {selectedLeadForInvoice && (
        <InvoiceModal
          lead={selectedLeadForInvoice}
          onClose={() => setSelectedLeadForInvoice(null)}
        />
      )}

      {/* Contract Modal */}
      {selectedLeadForContract && (
        <ContractModal
          lead={selectedLeadForContract}
          onClose={() => setSelectedLeadForContract(null)}
        />
      )}

    </div>
  );
};
