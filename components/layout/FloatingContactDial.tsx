"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { site } from "@/content/site";
import { Phone } from "@/components/system/icons";
import Link from "next/link";
import { cn } from "@/lib/utils";

// Custom SVG Icons
function WhatsAppIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function CalendarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

export function FloatingContactDial() {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const menuItems = [
    {
      id: "whatsapp",
      label: "WhatsApp Chat",
      href: site.whatsapp,
      icon: <WhatsAppIcon className="h-5 w-5" />,
      color: "hover:bg-[#25D366] hover:border-[#25D366] hover:text-ink",
      external: true,
    },
    {
      id: "call",
      label: "Call Office",
      href: `tel:${site.phoneHref}`,
      icon: <Phone className="h-5 w-5" />,
      color: "hover:bg-gold hover:border-gold hover:text-ink",
      external: true,
    },
    {
      id: "appointment",
      label: "Book Consultation",
      href: "/appointment",
      icon: <CalendarIcon className="h-5 w-5" />,
      color: "hover:bg-gold hover:border-gold hover:text-ink",
      external: false,
    },
  ];

  return (
    <div className="fixed bottom-8 right-8 z-[100] hidden flex-col items-end gap-3.5 lg:flex select-none">
      {menuItems.map((item, index) => {
        const isItemHovered = hoveredItem === item.id;
        
        const buttonContent = (
          <div
            onMouseEnter={() => setHoveredItem(item.id)}
            onMouseLeave={() => setHoveredItem(null)}
            className="flex items-center gap-3"
          >
            {/* Slide-out text label */}
            <motion.span
              initial={{ opacity: 0, x: 10, scale: 0.95 }}
              animate={{ 
                opacity: isItemHovered ? 1 : 0, 
                x: isItemHovered ? 0 : 10, 
                scale: isItemHovered ? 1 : 0.95 
              }}
              transition={{ duration: 0.2 }}
              className={cn(
                "pointer-events-none rounded border border-line-strong bg-soot/90 px-3 py-1.5 label-sm text-[11px] font-bold uppercase tracking-wider text-gold shadow-lg backdrop-blur-md",
                !isItemHovered && "hidden"
              )}
            >
              {item.label}
            </motion.span>

            {/* Circular action button */}
            <div
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-full border border-line-strong bg-ink text-ivory shadow-xl transition-all duration-300",
                item.color
              )}
            >
              {item.icon}
            </div>
          </div>
        );

        return (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.25, 
              delay: (menuItems.length - 1 - index) * 0.05,
              ease: [0.16, 1, 0.3, 1]
            }}
          >
            {item.external ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="block focus:outline-none"
              >
                {buttonContent}
              </a>
            ) : (
              <Link href={item.href} aria-label={item.label} className="block focus:outline-none">
                {buttonContent}
              </Link>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
