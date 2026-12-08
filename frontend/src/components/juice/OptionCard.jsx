// Une case de choix (format, base liquide ou texture).
// Vert foncé avec une coche quand elle est choisie, vert clair sinon.
import { CheckCircle2 } from 'lucide-react';

function OptionCard({ selected, onClick, icon, title, subtitle, right }) {
  return (
    <button
      onClick={onClick}
      className={`relative text-start rounded-2xl p-3 flex items-center gap-3 transition ${
        selected ? 'bg-fm-deep text-white' : 'bg-fm-mint text-fm-deep hover:bg-fm-pale'
      }`}
    >
      {icon && (
        <span className={`shrink-0 ${selected ? 'text-white' : 'text-fm-leaf'}`}>{icon}</span>
      )}
      <span className="flex-1">
        <span className="block font-bold leading-tight">{title}</span>
        <span className={`block text-xs mt-0.5 ${selected ? 'text-white/70' : 'text-gray-500'}`}>{subtitle}</span>
      </span>
      {right && <span className="shrink-0 font-bold text-sm pe-4">{right}</span>}
      {selected && <CheckCircle2 size={16} className="absolute top-2 end-2" />}
    </button>
  );
}

export default OptionCard;
