import BorderGlow from "../../components/BorderGlow";
import { Link } from "react-router-dom";

export default function ItemCard({
  title,
  description,
  image,
  creator,
  link,
  tags,
}) {
  return (
    <div className="w-80 hover:cursor-pointer">
      <BorderGlow
        edgeSensitivity={30}
        glowColor="40 80 80"
        backgroundColor="#120F17"
        borderRadius={28}
        glowRadius={40}
        glowIntensity={1}
        coneSpread={25}
        animated={false}
        colors={["#c084fc", "#f472b6", "#38bdf8"]}
      >
        <div className="bg-gray-300 rounded-t-[28px] flex h-52 justify-center p-4">
          {image ? (
            <img src={image} alt={title} className="h-full w-48 object-contain" />
          ) : (
            <span className="flex h-full w-full items-center justify-center text-7xl font-bold text-violet-700" aria-hidden="true">
              {title.charAt(0)}
            </span>
          )}
        </div>
        <div className="p-4">
          <h2 className="text-left text-lg text-white">
            <Link
              to={`/tool/${encodeURIComponent(title)}`}
              className="transition hover:text-violet-200"
            >
              {title}
            </Link>
          </h2>
          <p className="mb-3 text-left text-sm">{creator}</p>
          <p className="text-left text-sm">{description}</p>

          <div className="flex flex-wrap gap-2 text-[14px] mt-5">
            {tags.map((tag, index) => (
              <span
                key={index}
                className="px-2 border rounded-2xl bg-gray-700 text-gray-300 text-[12px]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-between gap-3 text-sm">
            <Link
              to={`/tool/${encodeURIComponent(title)}`}
              className="text-violet-300 transition hover:text-white"
            >
              View details
            </Link>
            <a
              href={link}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/15 px-3 py-1.5 text-gray-200 transition hover:border-violet-300 hover:text-white"
            >
              Visit site
            </a>
          </div>
        </div>
      </BorderGlow>
    </div>
  );
}
