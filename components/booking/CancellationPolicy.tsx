import React from "react";
import { CancellationPolicyProps } from "@/interfaces/index";

const CancellationPolicy: React.FC<CancellationPolicyProps> = ({
  freeCancellationDate = "Aug 23",
  checkInDate = "Aug 24",
}) => (
  <div className="mt-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
    <div className="mb-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-3">
        Cancellation Policy
      </h3>
      <div className="flex items-start mb-3">
        <svg
          className="w-5 h-5 text-green-600 mt-0.5 mr-2 flex-shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 13l4 4L19 7"
          />
        </svg>
        <p className="text-gray-700">
          <span className="font-medium">Full refund:</span> Cancel before{" "}
          {freeCancellationDate} for a 100% refund
        </p>
      </div>
      <div className="flex items-start">
        <svg
          className="w-5 h-5 text-amber-500 mt-0.5 mr-2 flex-shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <p className="text-gray-700">
          <span className="font-medium">Partial refund:</span> Cancel before
          check-in on {checkInDate} for a 50% refund (minus service fee)
        </p>
      </div>
    </div>

    <div>
      <h3 className="text-xl font-semibold text-gray-800 mb-3">Ground Rules</h3>
      <ul className="space-y-2 text-gray-700">
        <li className="flex items-start">
          <svg
            className="w-5 h-5 text-gray-500 mt-0.5 mr-2 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          Follow all posted house rules
        </li>
        <li className="flex items-start">
          <svg
            className="w-5 h-5 text-gray-500 mt-0.5 mr-2 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          Treat the property with respect
        </li>
        <li className="flex items-start">
          <svg
            className="w-5 h-5 text-gray-500 mt-0.5 mr-2 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          No smoking inside the property
        </li>
        <li className="flex items-start">
          <svg
            className="w-5 h-5 text-gray-500 mt-0.5 mr-2 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          No parties or events without prior approval
        </li>
        <li className="flex items-start">
          <svg
            className="w-5 h-5 text-gray-500 mt-0.5 mr-2 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          Report any damages immediately
        </li>
      </ul>
    </div>

    <p className="mt-6 text-sm text-gray-500">
      By completing this booking, you agree to our cancellation policy and
      ground rules.
    </p>
  </div>
);

export default CancellationPolicy;
