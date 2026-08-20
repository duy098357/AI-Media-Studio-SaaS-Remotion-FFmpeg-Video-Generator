import { THEMES, type ThemeId } from "@/lib/themes";

export function ThemePicker({
  value,
  onChange,
}: {
  value: ThemeId;
  onChange: (id: ThemeId) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {THEMES.map((theme) => (
        <button
          key={theme.id}
          type="button"
          onClick={() => onChange(theme.id)}
          className={`rounded-xl border px-3 py-2 text-left text-sm ${
            value === theme.id
              ? "border-white/40 bg-white/10"
              : "border-white/10 bg-white/5 hover:bg-white/8"
          }`}
        >
          <span
            className="mb-2 block h-2 w-full rounded-full"
            style={{ background: theme.accent }}
          />
          {theme.name}
        </button>
      ))}
    </div>
  );
}
