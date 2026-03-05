import { SunIcon, MoonIcon, LaptopIcon, CheckIcon, ChevronDown } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState, type ComponentType } from "react";

const OPTIONS: { value: string; label: string; Icon: ComponentType<{ className?: string }> }[] = [
  { value: "light", label: "Light", Icon: SunIcon },
  { value: "dark", label: "Dark", Icon: MoonIcon },
  { value: "system", label: "System", Icon: LaptopIcon },
];

export default function ThemeToggle() {
  const { theme = "system", setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (!menuRef.current || !btnRef.current) return;
      if (menuRef.current.contains(e.target as Node) || btnRef.current.contains(e.target as Node)) return;
      setOpen(false);
    }

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const handleSelect = (value: string) => {
    setTheme(value);
    setOpen(false);
  };

  const CurrentIcon = (OPTIONS.find((o) => o.value === theme) || OPTIONS[2]).Icon;

  return (
    <div className="relative">
      <button
        ref={btnRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open ? true : false}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-md px-3 py-1 bg-input text-foreground hover:bg-accent/5 focus:outline-none focus-visible:ring-ring/50"
      >
        <CurrentIcon className="size-4" />
        <span className="hidden sm:inline text-sm">
          {theme === "light" ? "Light" : theme === "dark" ? "Dark" : "System"}
        </span>
        <ChevronDown className="size-4" />
      </button>

      {open && (
        <div
          ref={menuRef}
          role="menu"
          aria-label="Theme selector"
          className="absolute right-0 mt-2 w-40 rounded-md bg-input text-foreground shadow-lg ring-1 ring-border z-50"
        >
          <div className="py-1">
            {OPTIONS.map((opt) => (
              <button
                key={opt.value}
                role="menuitem"
                onClick={() => handleSelect(opt.value)}
                className={`w-full text-left px-3 py-2 flex items-center justify-between gap-2 hover:bg-accent/10 transition-colors ${
                  theme === opt.value ? "font-semibold" : ""
                }`}
              >
                <div className="flex items-center gap-2">
                  <opt.Icon className="size-4" />
                  <span className="text-sm">{opt.label}</span>
                </div>
                {theme === opt.value && <CheckIcon className="size-4 text-primary" />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
