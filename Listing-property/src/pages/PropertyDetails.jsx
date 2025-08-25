
import { useMemo, useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { properties } from '../data/properties';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useAIRecommendations } from '../hooks/useAIRecommendations';
import VirtualStaging from '../components/VirtualStaging';
import ReviewSection from '../components/ReviewSection';
import ShareButton from '../components/ShareButton';
import AgentSocialLinks from "../components/AgentSocialLinks";
import VirtualTour from "../components/VirtualTour";
import MortgageCalculator from "../components/MortgageCalculator";
import PropertyAlerts from "../components/PropertyAlerts";
import Image360Viewer from "../components/Image360Viewer";

export default function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const property = useMemo(() => properties.find(x => String(x.id) === String(id)), [id]);
  const [activeTab, setActiveTab] = useState("gallery");
  const [zoomImg, setZoomImg] = useState(null);

  const [viewedProperties, setViewedProperties] = useLocalStorage('pf:viewed', []);
  const recommendations = useAIRecommendations(viewedProperties);

  useEffect(() => {
    if (property) {
      setViewedProperties(prev => {
        const filtered = prev.filter(p => p.id !== property.id);
        return [property, ...filtered].slice(0, 5);
      });
    }
  }, [property, setViewedProperties]);

  if (!property) {
    return (
      <div className="text-center">
        <p className="text-gray-500">Property not found.</p>
        <button onClick={() => navigate(-1)} className="mt-3 px-4 py-2 rounded-xl border">Go back</button>
      </div>
    );
  }

  const rupee = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

  const floorPlans = property.floorPlans || [
    { image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=600", title: "Ground Floor", area: "1,200 sq ft", rooms: 3, baths: 2 },
    { image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=600", title: "First Floor", area: "1,100 sq ft", rooms: 2, baths: 1 }
  ];

  const agentWithSocial = property.agent ? {
    ...property.agent,
    socialMedia: {
      linkedin: "https://linkedin.com/in/example",
      twitter: "https://twitter.com/example",
      facebook: "https://facebook.com/example",
      instagram: "https://instagram.com/example"
    }
  } : null;

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {/* Left/Main Content */}
      <div className="md:col-span-2 space-y-4">
        {/* Media Tabs */}
        <div className="bg-white rounded-2xl shadow-card p-3">
          <div className="flex gap-6 border-b mb-4">
            {["gallery","floor","tour","staging"].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-2 ${activeTab===tab ? "border-b-2 border-blue-600 font-semibold" : "text-gray-500"}`}
              >
                {tab==="gallery" ? "Gallery" : tab==="floor" ? "Floor Plans" : tab==="tour" ? "Virtual Tour" : "Virtual Staging"}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === "gallery" && (
            <div className="flex gap-2 overflow-x-auto snap-x snap-mandatory">
              {(property.images || []).map((src,i) => (
                <img
                  key={i}
                  src={src}
                  alt={`${property.title} ${i+1}`}
                  onClick={() => setZoomImg(src)}
                  className="h-72 w-auto rounded-xl snap-start object-cover cursor-zoom-in"
                />
              ))}
            </div>
          )}

          {activeTab === "floor" && (
            floorPlans.length ? (
              <div className="grid gap-4 md:grid-cols-2">
                {floorPlans.map((plan, i) => (
                  <div key={i} className="relative bg-gray-50 p-4 rounded-xl">
                    <img
                      src={plan.image}
                      alt={plan.title}
                      className="w-full h-48 object-contain rounded-xl border mb-3 cursor-zoom-in"
                      onClick={() => setZoomImg(plan.image)}
                    />
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-semibold">{plan.title}</h4>
                        <p className="text-sm text-gray-600">
                          {plan.area} • {plan.rooms} rooms • {plan.baths} baths
                        </p>
                      </div>
                      <button 
                        onClick={() => {
                          const link = document.createElement('a');
                          link.href = plan.image;
                          link.download = `floor-plan-${i+1}-${property.title.replace(/\s+/g, '-')}.jpg`;
                          document.body.appendChild(link);
                          link.click();
                          document.body.removeChild(link);
                        }}
                        className="px-3 py-1 bg-white border rounded-lg text-sm hover:bg-gray-50 flex items-center gap-1"
                      >
                        <span>⬇️</span> Download
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : <p className="text-gray-500">No floor plans available.</p>
          )}

          {activeTab === "tour" && (
            <div className="w-full">
              {property.videoTour ? (
                <VirtualTour tour={{ type: 'video', url: property.videoTour, thumbnail: property.images?.[0] }} />
              ) : property.virtualTour ? (
                <VirtualTour tour={{ type: 'iframe', url: property.virtualTour, thumbnail: property.images?.[0] }} />
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500 mb-4">No virtual tour available.</p>
                  <button
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    onClick={() => setActiveTab("staging")}
                  >
                    Try Virtual Staging Instead
                  </button>
                </div>
              )}
            </div>
          )}

      {activeTab === "staging" && (
  <VirtualStagingWrapper
    originalImage={property.images?.[0]}
    propertyType={property.type}
    currentProperty={property}
    viewedProperties={viewedProperties} // pass from local storage
  />
)}


        </div>

        {/* Video Tour (if available) */}
        {property.videoTour && activeTab !== "tour" && (
          <div className="mt-4 bg-white rounded-2xl shadow-card overflow-hidden">
            <iframe
              title="Video tour"
              width="100%"
              height="380"
              src={property.videoTour}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        )}

        {/* Location Section */}
        <div className="bg-white rounded-2xl shadow-card p-4">
          <h3 className="font-semibold mb-3">Location</h3>
          <div className="rounded-xl overflow-hidden shadow-sm h-64">
            <iframe
              title="Property Map"
              width="100%"
              height="100%"
              className="rounded-xl"
              src={`https://www.openstreetmap.org/export/embed.html?bbox=${property.lng-0.01}%2C${property.lat-0.01}%2C${property.lng+0.01}%2C${property.lat+0.01}&layer=mapnik&marker=${property.lat}%2C${property.lng}`}
              style={{ border: 0 }}
              loading="lazy"
            ></iframe>
          </div>
          <p className="text-sm text-gray-600 mt-2">
            This property is located in {property.location}.
            {property.pois?.length > 0 && ' See nearby points of interest below.'}
          </p>
        </div>

        {/* Points of Interest */}
        {property.pois?.length > 0 && (
          <div className="bg-white rounded-2xl shadow-card p-4">
            <h3 className="font-semibold mb-2">Nearby Points of Interest</h3>
            <ul className="grid sm:grid-cols-2 gap-2 text-sm">
              {property.pois.map((poi,i) => (
                <li key={i} className="flex items-center justify-between rounded-xl border px-3 py-2">
                  <span>{poi.type}: <span className="font-medium">{poi.name}</span></span>
                  <span className="text-gray-500">{poi.distanceKm} km</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* AI Recommendations */}
        {recommendations.length > 0 && (
          <div className="bg-white rounded-2xl shadow-card p-4 mt-8">
            <h3 className="text-xl font-semibold mb-4">Similar Properties You Might Like</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recommendations.map(rec => (
                <div key={rec.id} className="border rounded-lg p-3 hover:shadow-md transition-shadow">
                  <img src={rec.images[0]} alt={rec.title} className="w-full h-40 object-cover rounded" />
                  <h4 className="font-medium mt-2">{rec.title}</h4>
                  <p className="text-gray-600 text-sm">{rec.location}</p>
                  <p className="font-bold">{rupee.format(rec.price)}</p>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-sm text-gray-500">{rec.beds} bed • {rec.baths} bath • {rec.area}</span>
                    <Link to={`/property/${rec.id}`} className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700">View Details</Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 360° Image Viewer */}
        <div className="bg-white rounded-2xl shadow-card p-4 mt-6">
          <h3 className="font-semibold text-xl mb-1">360° Image Viewer</h3>
          <p className="text-sm text-gray-500 mb-3">Explore property views</p>
          <Image360Viewer images={property.images || []} />
        </div>

        {/* Review, Mortgage, Alerts */}
        <MortgageCalculator price={property.price} />
        <PropertyAlerts property={property} />
        <ReviewSection propertyId={property.id} />

        {/* Tour Scheduler */}
        <div className="bg-white rounded-2xl shadow-card p-4 mt-6">
          <h3 className="font-semibold text-xl mb-2">Schedule a Tour</h3>
          <p className="text-sm text-gray-600 mb-2">Request a date & time to visit this property</p>
          <TourScheduler propertyTitle={property.title} />
        </div>
      </div>

      {/* Right Sidebar */}
      <aside className="space-y-4">
        {/* Property Info */}
        <div className="bg-white rounded-2xl shadow-card p-4">
          <div className="flex justify-between items-start mb-2">
            <h1 className="text-2xl font-bold">{property.title}</h1>
            <ShareButton property={property} />
          </div>
          <p className="text-gray-500">{property.location}</p>
          <p className="mt-2 text-xl font-semibold">{rupee.format(property.price)}</p>
          <p className="mt-1">{property.type} • {property.beds} Bed • {property.baths} Bath • {property.area}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {property.amenities?.map((a,i) => <span key={i} className="px-2 py-1 text-xs rounded-full bg-gray-100">{a}</span>)}
          </div>
        </div>

        {/* Contact Agent */}
        <div className="bg-white rounded-2xl shadow-card p-4">
          <h3 className="font-semibold mb-2">Contact Agent</h3>
          {agentWithSocial && <>
            <AgentCard agent={agentWithSocial} />
            <AgentSocialLinks agent={agentWithSocial} />
          </>}
          <InquiryForm propertyTitle={property.title} />
        </div>

        <Link to="/listings" className="inline-block px-4 py-2 rounded-xl border hover:bg-gray-50 transition-colors">← Back to listings</Link>
      </aside>

      {/* Zoom Modal */}
      {zoomImg && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50" onClick={() => setZoomImg(null)}>
          <img src={zoomImg} alt="Zoomed" className="max-h-[90vh] max-w-[90vw] object-contain cursor-zoom-out"/>
        </div>
      )}
    </div>
  );
}
// -------------------------
// VirtualStagingWrapper Component
// -------------------------
function VirtualStagingWrapper({ originalImage, propertyType, currentProperty, viewedProperties }) {
  // ✅ Now it's safe to use hooks
  const recommendations = useAIRecommendations(viewedProperties);

  return (
    <VirtualStaging
      originalImage={originalImage}
      propertyType={propertyType}
      currentProperty={currentProperty}
      recommendations={recommendations} // optional, if your VirtualStaging uses it
    />
  );
}

// -------------------------
// AgentCard Component
// -------------------------
function AgentCard({ agent }) {
  if (!agent) return null;
  return (
    <div className="mb-3 rounded-xl border p-3">
      <div className="font-medium">{agent.name}</div>
      <div className="text-sm text-gray-600">{agent.email}</div>
      <div className="text-sm text-gray-600">{agent.phone}</div>
      <div className="mt-2 flex gap-2">
        <a href={`tel:${agent.phone}`} className="px-3 py-1 rounded-xl bg-gray-900 text-white hover:bg-gray-800 transition-colors">Call</a>
        <a href={`mailto:${agent.email}`} className="px-3 py-1 rounded-xl border hover:bg-gray-50 transition-colors">Email</a>
      </div>
    </div>
  );
}

// -------------------------
// InquiryForm Component
// -------------------------
function InquiryForm({ propertyTitle }) {
  const [form, setForm] = useState({ 
    name: "", 
    email: "", 
    phone: "", 
    message: `I'm interested in ${propertyTitle}. Please contact me.` 
  });
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSaving, setIsSaving] = useState(false);

  const validate = f => {
    const e = {};
    if (!f.name.trim()) e.name = "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Valid email is required";
    if (!/^\+?\d{7,15}$/.test(f.phone.replace(/\s/g,''))) e.phone = "Valid phone is required";
    if (!f.message.trim()) e.message = "Message cannot be empty";
    return e;
  };

  const update = (k, v) => {
    const next = { ...form, [k]: v };
    setForm(next);
    setErrors(validate(next));
  };

  const submit = async (e) => {
    e.preventDefault();
    const eMap = validate(form);
    setErrors(eMap);
    if (Object.keys(eMap).length) return;

    setIsSaving(true);

    try {
      // simulate API delay
      await new Promise(res => setTimeout(res, 1000));

      // fake success
      setSent(true);
      setForm({
        name: "",
        email: "",
        phone: "",
        message: `I'm interested in ${propertyTitle}. Please contact me.`
      });
    } catch (error) {
      setErrors({ submit: 'Failed to send inquiry. Please try again.' });
    } finally {
      setIsSaving(false);
    }
  };

  if (sent) return (
    <div className="rounded-xl bg-green-50 border border-green-200 p-3 text-green-800">
      ✅ Thank you! Your inquiry has been sent. We'll get back to you shortly.
    </div>
  );

  return (
    <form onSubmit={submit} className="space-y-2">
      { [["name","Your name","text"], ["email","Email address","email"], ["phone","Phone number","tel"]].map(([k,label,type]) => (
        <div key={k}>
          <label className="text-sm text-gray-600">{label}</label>
          <input
            type={type}
            value={form[k]}
            onChange={e => update(k, e.target.value)}
            className={`w-full mt-1 rounded-xl border px-3 py-2 ${errors[k] ? "border-rose-400" : ""}`}
          />
          {errors[k] && <div className="text-xs text-rose-600 mt-1">{errors[k]}</div>}
        </div>
      ))}

      <div>
        <label className="text-sm text-gray-600">Message</label>
        <textarea
          rows={4}
          value={form.message}
          onChange={e => update("message", e.target.value)}
          className={`w-full mt-1 rounded-xl border px-3 py-2 ${errors.message ? "border-rose-400" : ""}`}
        />
        {errors.message && <div className="text-xs text-rose-600 mt-1">{errors.message}</div>}
      </div>

      {errors.submit && (
        <div className="text-xs text-rose-600 mt-1">{errors.submit}</div>
      )}

      <button 
        type="submit"
        className="mt-2 px-4 py-2 rounded-2xl bg-blue-600 text-white hover:bg-blue-700 transition-colors w-full"
        disabled={isSaving}
      >
        {isSaving ? 'Sending...' : 'Send Inquiry'}
      </button>
    </form>
  );
}

// -------------------------
// TourScheduler Component
// -------------------------
function TourScheduler({ propertyTitle }) {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!date || !time) return;
    setSubmitted(true);
  };

  if (submitted) return (
    <div className="rounded-xl bg-green-50 border border-green-200 p-3 text-green-800">
      ✅ Tour request sent for {propertyTitle} on {date} at {time}.
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <div>
        <label className="text-sm text-gray-600">Date</label>
        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          className="w-full mt-1 rounded-xl border px-3 py-2"
        />
      </div>
      <div>
        <label className="text-sm text-gray-600">Time</label>
        <input
          type="time"
          value={time}
          onChange={e => setTime(e.target.value)}
          className="w-full mt-1 rounded-xl border px-3 py-2"
        />
      </div>
      <button
        type="submit"
        className="px-4 py-2 rounded-2xl bg-blue-600 text-white hover:bg-blue-700 w-full"
      >
        Request Tour
      </button>
    </form>
  );
}
