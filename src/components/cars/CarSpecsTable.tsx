import type { Car } from "@/types";
import { formatOdometer } from "@/utils/helpers";

export function CarSpecsTable({ car }: { car: Car }) {
  const specs = [
    { label: "Make",         value: car.make },
    { label: "Model",        value: car.model },
    { label: "Year",         value: car.year },
    { label: "Variant",      value: car.variant },
    { label: "Body Type",    value: car.body_type },
    { label: "Fuel Type",    value: car.fuel_type },
    { label: "Transmission", value: car.transmission },
    { label: "Drive Type",   value: car.drive_type },
    { label: "Engine",       value: car.engine },
    { label: "Odometer",     value: formatOdometer(car.odometer_km) },
    { label: "Colour",       value: car.color_exterior },
    { label: "Interior",     value: car.color_interior },
    { label: "Seats",        value: car.seats },
    { label: "Doors",        value: car.doors },
    { label: "Condition",    value: car.condition },
    ...(car.rego ? [{ label: "Registration", value: car.rego }] : []),
  ];

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Specifications</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-gray-100 rounded-xl overflow-hidden border border-gray-100">
        {specs.map((spec, i) => (
          <div
            key={spec.label}
            className={`flex justify-between items-center px-4 py-3 bg-white text-sm ${
              i % 2 === 0 ? "sm:border-r border-gray-100" : ""
            }`}
          >
            <span className="text-gray-500">{spec.label}</span>
            <span className="font-medium text-gray-900 text-right">{spec.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
