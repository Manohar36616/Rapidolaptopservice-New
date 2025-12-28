import { Building2, CreditCard, Shield } from "lucide-react";

const CorporatePartners = () => {
  const corporateClients = [
    { name: "Teranium Pvt.Ltd", abbrev: "TPL" },
    { name: "NexGen Solutions", abbrev: "NGS" },
    { name: "Visionary Tech", abbrev: "VT" },
    { name: "Cloudify Systems", abbrev: "CS" },
    { name: "DataPrime Corp", abbrev: "DPC" },
    { name: "InnovateTech", abbrev: "INN" },
  ];

  const paymentPartners = [
    { name: "Visa", color: "from-blue-600 to-blue-700" },
    { name: "Mastercard", color: "from-red-500 to-orange-500" },
    { name: "UPI", color: "from-green-600 to-teal-600" },
    { name: "PhonePe", color: "from-purple-600 to-purple-700" },
    { name: "GPay", color: "from-blue-500 to-green-500" },
    { name: "Paytm", color: "from-blue-500 to-cyan-500" },
  ];

  return (
    <section className="py-16 bg-slate-50">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Corporate Clients */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-slate-600 mb-4">
            <Building2 className="w-5 h-5" />
            <span className="text-sm font-medium uppercase tracking-wider">Trusted By Leading Companies</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8">
            Corporate Clients & Partners
          </h2>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-4 mb-12">
            {corporateClients.map((client, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-4 border border-slate-200 hover:border-amber-300 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-slate-700 to-slate-900 rounded-lg flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform">
                  <span className="text-white font-bold text-sm">{client.abbrev}</span>
                </div>
                <p className="text-xs text-slate-600 truncate">{client.name}</p>
              </div>
            ))}
          </div>

          <div className="bg-amber-50 rounded-2xl p-6 border border-amber-200 max-w-2xl mx-auto">
            <p className="text-amber-800 font-medium">
              <span className="text-2xl font-bold">500+</span> Corporate clients trust us for their IT support needs
            </p>
          </div>
        </div>

        {/* Payment Partners */}
        <div className="mt-16 pt-12 border-t border-slate-200">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 text-slate-600 mb-4">
              <CreditCard className="w-5 h-5" />
              <span className="text-sm font-medium uppercase tracking-wider">Secure Payment Options</span>
            </div>
            <p className="text-slate-600">Pay securely with your preferred payment method</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {paymentPartners.map((partner, index) => (
              <div
                key={index}
                className={`bg-gradient-to-r ${partner.color} px-6 py-3 rounded-lg text-white font-bold text-sm shadow-md hover:shadow-lg transition-shadow`}
              >
                {partner.name}
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-2 mt-6 text-green-600">
            <Shield className="w-5 h-5" />
            <span className="text-sm font-medium">100% Secure Payments • SSL Encrypted</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CorporatePartners;
