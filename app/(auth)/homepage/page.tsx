"use client";

import { useState } from "react";
import ForYouPage from "./ForYouPage";
import WriteYouPage from "./WriteYouPage";

const HomeClient = () => {
  const [activeTab, setActiveTab] = useState<"for-you" | "write-you">(
    "for-you"
  );

  return (
    <>
      {/* TOP NAVIGATION */}
      <div className="flex gap-6 border-b pb-2 px-2  mb-4 sticky z-50 top-[80px] bg-white">
        <button
          className={`font-semibold ${
            activeTab === "for-you" ? "text-black" : "text-gray-500"
          }`}
          onClick={() => setActiveTab("for-you")}
        >
          For you
        </button>

        <button
          className={`font-semibold ${
            activeTab === "write-you" ? "text-black" : "text-gray-500"
          }`}
          onClick={() => setActiveTab("write-you")}
        >
          Write you
        </button>
      </div>

      {/* CONTENT */}
      {activeTab === "for-you" ? <ForYouPage /> : <WriteYouPage />}
    </>
  );
};

export default HomeClient;
