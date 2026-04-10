import { useNavigate } from "react-router";

export default function SectionHeader({
  title,
  subtitle,
  action,
  id,
  navigateTitle,
}) {
  const navigate = useNavigate();
  const handleNavigate = () => {
    if (id) {
      navigate(`/categories/${title}/${id}`);
    } else {
      navigate(`/categories/${title}/${navigateTitle}`);
    }
  };
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
          {title}
        </h2>
        {subtitle && (
          <p className="text-slate-500 mt-1 text-sm md:text-base">{subtitle}</p>
        )}
      </div>

      {action && (
        <button
          onClick={handleNavigate}
          className="
                     text-sm font-medium whitespace-nowrap
                     px-5 py-2 rounded-full
                     border border-slate-200 text-slate-600
                      hover:scale-105 hover:cursor-pointer
                     transition-all duration-300
                    "
        >
          {action}
        </button>
      )}
    </div>
  );
}
