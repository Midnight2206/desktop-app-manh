import type { LucideIcon } from "lucide-react";

type TabItem = {
  id: string;
  label: string;
  icon: LucideIcon;
};

type TabsProps = {
  items: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
};

export function Tabs({ items, activeId, onChange }: TabsProps) {
  return (
    <div className="flex w-full flex-wrap items-center justify-between gap-2 sm:flex-nowrap">
      {items.map((item) => {
        const Icon = item.icon;
        const active = item.id === activeId;
        return (
          <button
            key={item.id}
            onClick={() => onChange(item.id)}
            className={`flex min-w-[calc(50%-0.25rem)] flex-1 flex-col items-center justify-center px-4 py-3 rounded-xl border transition-all text-xs sm:min-w-0 sm:text-sm ${
              active
                ? "border-indigo-400 bg-indigo-100 dark:border-indigo-500 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-200"
                : "border-transparent text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            } cursor-pointer`}
          >
            <Icon className="w-6 h-6" />
            <span className="mt-1 font-semibold">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
