export default function ServiceCard({ title, description, image, link }) {
  return (
    <div className="bg-white shadow-md rounded overflow-hidden hover:shadow-xl transition">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-gray-700 mb-4">{description}</p>
        {link && <a href={link} className="text-blue-800 font-medium hover:underline">En savoir plus</a>}
      </div>
    </div>
  )
}
