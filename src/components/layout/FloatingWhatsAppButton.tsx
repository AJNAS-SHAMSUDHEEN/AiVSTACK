"use client";

import { usePathname } from "next/navigation";

export function FloatingWhatsAppButton() {
  const pathname = usePathname();

  // Keep admin workspace uncluttered
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <a
      href="https://wa.me/918921202909"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      className="group fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] p-3 sm:p-3.5 text-white shadow-[0_8px_28px_rgba(37,211,102,0.35)] ring-1 ring-white/20 transition-all duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cyan)]"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-6 w-6 fill-current shrink-0"
        aria-hidden="true"
      >
        <path d="M16.004 3.2C8.947 3.2 3.204 8.942 3.204 16c0 2.256.592 4.46 1.716 6.404L3.094 29.07l6.824-1.789A12.74 12.74 0 0 0 16.004 28.8c7.057 0 12.8-5.743 12.8-12.8S23.061 3.2 16.004 3.2Zm0 23.36a10.52 10.52 0 0 1-5.367-1.469l-.385-.228-4.049 1.062 1.081-3.947-.251-.399A10.517 10.517 0 0 1 5.444 16c0-5.822 4.737-10.56 10.56-10.56 5.822 0 10.56 4.738 10.56 10.56 0 5.823-4.738 10.56-10.56 10.56Zm5.792-7.908c-.317-.159-1.878-.927-2.169-1.033-.29-.105-.502-.158-.714.159s-.82 1.033-1.005 1.245c-.185.211-.37.238-.687.079-.317-.159-1.339-.494-2.551-1.575-.943-.841-1.579-1.88-1.764-2.197-.185-.317-.02-.489.139-.647.143-.142.317-.37.476-.555.158-.185.211-.317.317-.529.105-.211.053-.396-.027-.555-.079-.159-.714-1.72-.979-2.354-.258-.618-.52-.534-.714-.544l-.608-.011c-.211 0-.555.079-.846.396s-1.11 1.085-1.11 2.646 1.137 3.069 1.295 3.28c.159.211 2.238 3.417 5.421 4.791.757.327 1.348.522 1.809.669.76.242 1.452.208 1.999.126.61-.091 1.878-.767 2.143-1.508.264-.741.264-1.376.185-1.508-.079-.132-.29-.211-.608-.37Z" />
      </svg>
      <span className="hidden md:inline-block max-w-0 overflow-hidden whitespace-nowrap text-xs font-semibold transition-all duration-200 group-hover:max-w-[140px] group-hover:pr-1">
        WhatsApp
      </span>
    </a>
  );
}
