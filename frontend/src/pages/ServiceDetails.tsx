import { useParams } from "react-router-dom";

export default function ServiceDetails() {
  const { slug } = useParams();

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold">{slug}</h1>
    </div>
  );
}
