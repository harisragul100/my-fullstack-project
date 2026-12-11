import { useParams } from "react-router-dom";
import { services } from "../data/service";

export default function ServiceDetails() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold">
        {service?.title || "Service Not Found"}
      </h1>
      <p className="text-lg text-gray-600 mt-4">{service?.description}</p>
      <ul className="mt-6 space-y-2">
        {service?.features.map((feature, index) => (
          <li key={index} className="flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );
}
