"use client";

import {
  CreditCard,
  Share2,
  MessageCircle,
  TrendingUp,
  Share,
} from "lucide-react";

const QuickActions = () => {
  const actions = [
    { key: "withdraw", label: "Withdraw", icon: <CreditCard /> },
    { key: "referral", label: "Referral", icon: <Share2 /> },
    { key: "support", label: "Support", icon: <MessageCircle /> },
    { key: "invest", label: "Invest", icon: <TrendingUp /> },
  ];
  return (
    <div className="grid grid-cols-4 gap-4 mt-6">
      {actions.map((action) => (
        <button
          key={action.key}
          className="bg-white p-4 rounded-lg shadow flex flex-col items-center"
        >
          <div className="bg-gray-100 p-3 rounded-full">{action.icon}</div>
          <span className="mt-2 text-sm">{action.label}</span>
        </button>
      ))}
    </div>
  );
};

export default QuickActions;
