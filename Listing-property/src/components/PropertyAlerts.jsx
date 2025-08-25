import { useState } from "react";

export default function PropertyAlerts({ property }) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [tourDate, setTourDate] = useState("");
  const [tourScheduled, setTourScheduled] = useState(false);

  // Count POIs for visual bars
  const countPOI = (type) => property.pois?.filter(p => p.type === type).length || 0;
  const maxCount = Math.max(countPOI("School"), countPOI("Park"), countPOI("Grocery"), 1);

  // Email subscription handler
  const handleSubscribe = async () => {
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
      alert("Please enter a valid email.");
      return;
    }

    // Simulate API call
    await new Promise((res) => setTimeout(res, 500));

    setSubscribed(true);
    setEmail("");
  };

  // Tour scheduling handler
  const handleScheduleTour = () => {
    if (!tourDate) {
      alert("Please select a date for your tour.");
      return;
    }
    setTourScheduled(true);
  };

  return (
    <div className="p-4 bg-white rounded-2xl shadow mt-6 space-y-6">
      
      {/* Property Alerts */}
      <div>
        <h3 className="text-lg font-semibold mb-2">Property Alerts</h3>
        <p className="text-sm text-gray-600">
          Get notified when similar properties are listed
        </p>
        {subscribed ? (
          <p className="text-green-600 mt-2">
            ✅ Subscribed! You'll receive updates for {property.title}.
          </p>
        ) : (
          <div className="mt-3 flex gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 border rounded p-2"
            />
            <button
              onClick={handleSubscribe}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
            >
              Subscribe
            </button>
          </div>
        )}
      </div>

      {/* Tour Scheduling */}
      <div>
        <h3 className="text-lg font-semibold mb-2">Schedule a Tour</h3>
        {tourScheduled ? (
          <p className="text-green-600 mt-2">
            ✅ Tour scheduled on {tourDate}
          </p>
        ) : (
          <div className="flex gap-2 items-center">
            <input
              type="date"
              value={tourDate}
              onChange={(e) => setTourDate(e.target.value)}
              className="border rounded p-2 flex-1"
            />
            <button
              onClick={handleScheduleTour}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
            >
              Schedule
            </button>
          </div>
        )}
      </div>

      {/* Neighborhood Insights with Visual Bars */}
      <div>
        <h3 className="text-lg font-semibold mb-2">Neighborhood Insights</h3>
        <div className="space-y-2">
          {["School","Park","Grocery"].map(type => {
            const count = countPOI(type);
            const widthPercent = Math.min((count / maxCount) * 100, 100);
            return (
              <div key={type}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{type}s</span>
                  <span>{count}</span>
                </div>
                <div className="bg-gray-200 h-3 rounded">
                  <div
                    className="bg-blue-600 h-3 rounded transition-all duration-500"
                    style={{ width: `${widthPercent}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
