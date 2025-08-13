"use client";

import { useState } from "react";

const Navbar = () => {
  const [hidden, setHidden] = useState(false);

  const balance = 750;
  return (
    <header className="bg-white">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/logo.png" className="h-8 w-auto" />
          <div>
            <div className="text-sm font-semibold">GAB INVESTMENT</div>
            <div className="text-sx text-gray-500">
              An investment that takes you to a greater heights
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-sm">
              Tickets <span className="font-medium">0</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-sm text-gray-600">Balance</div>
              <div className="font-semibold">
                {hidden
                  ? "****"
                  : `
                N${balance.toLocaleString()}
              `}
              </div>
            </div>
            <button
              onClick={() => setHidden((s) => !s)}
              className="ml-2 text-xs text-gray-500 hover:underline"
            >
              {hidden ? "Show" : "Hide"}
            </button>
          </div>
          <button className="px-3 py-1 bg-teal-600 text-white rounded-md text-sm">
            Deposit
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
