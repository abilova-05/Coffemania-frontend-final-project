import React, { useState, useEffect } from "react";
import { Phone, Mail } from "lucide-react";

const LocationsPage = () => {
  const [locationsData, setLocationsData] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState("marmaric");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("./data/location.json")
      .then((res) => res.json())
      .then((data) => {
        setLocationsData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("JSON yüklənmədi:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Yüklənir...
      </div>
    );
  }

  if (!locationsData) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600">
        Xəta baş verdi.
      </div>
    );
  }

  const { categories, locations } = locationsData;
  const currentLocation = locations[selectedLocation];

  return (
    <div className="min-h-screen bg-white flex flex-row">
      <div
        className="
          w-72 border-r border-gray-200 bg-white min-h-screen pb-6 z-40 overflow-y-auto
          sticky top-[100px] pt-25
        "
      >
        <div className="p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Məkanlarımız</h2>
          <div className="space-y-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedLocation(cat.id)}
                className={`block w-full text-left px-3 py-3 text-sm border-l-2 rounded-r-lg transition-all ${
                  selectedLocation === cat.id
                    ? "border-amber-600 text-amber-600 font-semibold bg-amber-50"
                    : "border-transparent text-gray-700 hover:text-amber-600 hover:bg-gray-50"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 pt-32 pb-20 px-6">
        {currentLocation && (
          <div className="max-w-4xl mx-auto space-y-6">
            <h1 className="text-2xl md:text-4xl font-bold text-gray-900">
              Coffeemania{" "}
              <span className="text-amber-700">
                {currentLocation.name.replace("Coffeemania ", "")}
              </span>
            </h1>

            <div className="text-gray-600 space-y-3">
              <p className="text-sm md:text-base">{currentLocation.address}</p>
              <p className="text-sm md:text-base">{currentLocation.postalCode}</p>

              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex items-center gap-2">
                  <Phone size={18} className="text-amber-600 flex-shrink-0" />
                  <a
                    href={`tel:${currentLocation.phone}`}
                    className="hover:underline text-sm md:text-base break-all hover:text-amber-600 transition-colors"
                  >
                    {currentLocation.phone}
                  </a>
                </div>

                <div className="flex items-center gap-2">
                  <Mail size={18} className="text-amber-600 flex-shrink-0" />
                  <a
                    href={`mailto:${currentLocation.email}`}
                    className="hover:underline text-sm md:text-base break-all hover:text-amber-600 transition-colors"
                  >
                    {currentLocation.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <img
                src={currentLocation.image}
                alt={currentLocation.name}
                className="w-full h-[250px] md:h-[400px] object-cover rounded-lg "
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/800x400/f3f4f6/6b7280?text=Coffeemania";
                }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LocationsPage;
