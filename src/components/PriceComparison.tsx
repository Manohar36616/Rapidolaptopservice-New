import { Check, X, Zap, Building2, Wrench } from "lucide-react";

const PriceComparison = () => {
  const comparisonData = [
    {
      feature: "Doorstep Service",
      rapido: true,
      authorized: false,
      local: false,
    },
    {
      feature: "90-Day Warranty",
      rapido: true,
      authorized: true,
      local: false,
    },
    {
      feature: "Genuine Parts",
      rapido: true,
      authorized: true,
      local: false,
    },
    {
      feature: "Same Day Repair",
      rapido: true,
      authorized: false,
      local: true,
    },
    {
      feature: "Transparent Pricing",
      rapido: true,
      authorized: false,
      local: false,
    },
    {
      feature: "Free Diagnosis",
      rapido: true,
      authorized: false,
      local: false,
    },
    {
      feature: "Data Safety Guarantee",
      rapido: true,
      authorized: true,
      local: false,
    },
    {
      feature: "Pay After Service",
      rapido: true,
      authorized: false,
      local: true,
    },
  ];

  const providers = [
    {
      name: "Rapido Laptop",
      icon: Zap,
      price: "₹499",
      priceLabel: "Starting",
      highlight: true,
      color: "from-amber-500 to-amber-600",
      features: 8,
    },
    {
      name: "Authorized Center",
      icon: Building2,
      price: "₹2,999",
      priceLabel: "Starting",
      highlight: false,
      color: "from-slate-400 to-slate-500",
      features: 4,
    },
    {
      name: "Local Shop",
      icon: Wrench,
      price: "₹399",
      priceLabel: "Varies",
      highlight: false,
      color: "from-slate-400 to-slate-500",
      features: 2,
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12">
          <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">
            Why Choose Us?
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-4">
            Compare & Save
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            See how Rapido Laptop Service compares to other repair options in Hyderabad.
          </p>
        </div>

        {/* Provider Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {providers.map((provider, index) => (
            <div
              key={index}
              className={`rounded-2xl p-6 text-center ${
                provider.highlight
                  ? "bg-gradient-to-b from-amber-50 to-amber-100 border-2 border-amber-400 shadow-xl shadow-amber-500/20 relative"
                  : "bg-slate-50 border border-slate-200"
              }`}
            >
              {provider.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-amber-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                  BEST VALUE
                </div>
              )}
              <div
                className={`w-16 h-16 bg-gradient-to-br ${provider.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}
              >
                <provider.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className={`font-bold text-lg mb-2 ${provider.highlight ? "text-amber-900" : "text-slate-700"}`}>
                {provider.name}
              </h3>
              <div className="mb-4">
                <span className={`text-3xl font-bold ${provider.highlight ? "text-amber-600" : "text-slate-600"}`}>
                  {provider.price}
                </span>
                <span className="text-sm text-slate-500 block">{provider.priceLabel}</span>
              </div>
              <div className={`text-sm font-medium ${provider.highlight ? "text-green-600" : "text-slate-500"}`}>
                {provider.features}/8 Features
              </div>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-100">
                  <th className="text-left p-4 font-semibold text-slate-700">Feature</th>
                  <th className="p-4 font-semibold text-amber-600 bg-amber-50">Rapido</th>
                  <th className="p-4 font-semibold text-slate-600">Authorized</th>
                  <th className="p-4 font-semibold text-slate-600">Local Shop</th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, index) => (
                  <tr key={index} className="border-t border-slate-200">
                    <td className="p-4 text-slate-700">{row.feature}</td>
                    <td className="p-4 text-center bg-amber-50/50">
                      {row.rapido ? (
                        <Check className="w-6 h-6 text-green-500 mx-auto" />
                      ) : (
                        <X className="w-6 h-6 text-red-400 mx-auto" />
                      )}
                    </td>
                    <td className="p-4 text-center">
                      {row.authorized ? (
                        <Check className="w-6 h-6 text-green-500 mx-auto" />
                      ) : (
                        <X className="w-6 h-6 text-red-400 mx-auto" />
                      )}
                    </td>
                    <td className="p-4 text-center">
                      {row.local ? (
                        <Check className="w-6 h-6 text-green-500 mx-auto" />
                      ) : (
                        <X className="w-6 h-6 text-red-400 mx-auto" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="text-center mt-8">
          <p className="text-lg text-slate-700">
            <span className="font-bold text-amber-600">Save up to 60%</span> compared to authorized service centers
          </p>
        </div>
      </div>
    </section>
  );
};

export default PriceComparison;
