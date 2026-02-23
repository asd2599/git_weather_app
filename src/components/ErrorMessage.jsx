import { AlertCircle, RefreshCw } from "lucide-react";
import React from "react";

const ErrorMessage = ({ error }) => {
  return (
    <div className="bg-red-500 backdrop-blur-xl rounded-3xl p-8 border border-white/20">
      <div className="flex items-center justify-between">
        <div className="relative">
          <AlertCircle className="w-6 h-6 text-red-300" />
        </div>
        <h3 className="text-xl font-semibold text-white">
          Something went wrong...
        </h3>
      </div>
      <p className="text-white/60 mb-6 leading-relaxed mt-2 font-mono bg-black/20 p-3 rounded-lg text-sm break-all">
        {error || "Please try again later."}
      </p>

      <button
        onClick={() => window.location.reload()}
        className="flex items-center justify-center w-full px-6 py-2 rounded-full bg-white/20 hover:bg-white/30 transition-all duration-300 ease-in-out mt-4"
      >
        <RefreshCw className="w-4 h-4 text-white mr-2" />
        <span className="text-white">Try Again</span>
      </button>
    </div>
  );
};

export default ErrorMessage;
