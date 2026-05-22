import { Link } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';

interface FortuneCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  to: string;
  gradient?: string;
}

export default function FortuneCard({
  title,
  description,
  icon: Icon,
  to,
  gradient = 'from-red-primary to-red-dark',
}: FortuneCardProps) {
  return (
    <Link to={to} className="block">
      <div
        className="card-fortune group cursor-pointer hover:-translate-y-1 transition-all duration-300"
      >
        <div className="flex items-start gap-4">
          <div
            className={`flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br ${gradient}
                        flex items-center justify-center shadow-lg`}
          >
            <Icon className="w-7 h-7 text-gold-light" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-title text-lg text-red-primary mb-1 group-hover:text-gold transition-colors">
              {title}
            </h3>
            <p className="text-sm text-red-primary/60 leading-relaxed">
              {description}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}
