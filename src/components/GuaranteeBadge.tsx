import { Shield, CheckCircle } from "lucide-react";

const GuaranteeBadge = () => {
  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 md:p-8 border border-green-200 shadow-lg">
      <div className="flex flex-col md:flex-row items-center gap-6">
        {/* Badge Icon */}
        <div className="relative">
          <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30">
            <Shield className="w-12 h-12 text-white" />
          </div>
          <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center border-2 border-white">
            <CheckCircle className="w-5 h-5 text-white" />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 text-center md:text-left">
          <h3 className="text-2xl font-bold text-slate-900 mb-2">
            100% Satisfaction Guarantee
          </h3>
          <p className="text-slate-600 mb-4 max-w-xl">
            Not happy with our service? We'll fix it for free or refund your money. 
            That's our promise to you with every repair.
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm">
            <div className="flex items-center gap-2 text-green-700">
              <CheckCircle className="w-4 h-4" />
              <span>90-Day Warranty</span>
            </div>
            <div className="flex items-center gap-2 text-green-700">
              <CheckCircle className="w-4 h-4" />
              <span>Money Back Guarantee</span>
            </div>
            <div className="flex items-center gap-2 text-green-700">
              <CheckCircle className="w-4 h-4" />
              <span>Genuine Parts Only</span>
            </div>
            <div className="flex items-center gap-2 text-green-700">
              <CheckCircle className="w-4 h-4" />
              <span>No Hidden Charges</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuaranteeBadge;
