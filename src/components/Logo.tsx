interface LogoProps {
  light?: boolean;
}

export function Logo({ light = false }: LogoProps) {
  return (
    <span className="inline-flex items-center gap-3">
      <span
        className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
          light ? 'bg-white/15 text-white' : 'bg-[#075E5A] text-[#EAF7F3]'
        }`}
      >
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M7.5 8.5C7.5 5.9 9.5 4 11.8 4C13 4 13.7 4.7 14 4.7C14.3 4.7 15 4 16.2 4C18.5 4 20.5 5.9 20.5 8.5C20.5 13 18.4 16.2 17.5 20C17.2 21.3 16.3 22 15.4 22C14.6 22 14.4 18.2 14 18.2C13.6 18.2 13.4 22 12.6 22C11.7 22 10.8 21.3 10.5 20C9.6 16.2 7.5 13 7.5 8.5Z"
            transform="translate(-2 -1)"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-[Manrope] text-lg font-bold tracking-tight ${
            light ? 'text-white' : 'text-[#075E5A]'
          }`}
        >
          CREA <span className={light ? 'text-[#EAF7F3]' : 'text-[#168C85]'}>DENTAL</span>
        </span>
        <span
          className={`mt-1 text-[10px] font-medium uppercase tracking-[0.2em] ${
            light ? 'text-white/75' : 'text-[#243746]/60'
          }`}
        >
          Marylebone Studio
        </span>
      </span>
    </span>
  );
}
