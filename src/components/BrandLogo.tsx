import type { SupportedBrand } from "@/data/kakinada";

interface BrandLogoProps {
  brand: SupportedBrand;
}

export function BrandLogo({ brand }: BrandLogoProps) {
  switch (brand) {
    case "LG":
      return (
        <svg
          viewBox="0 0 120 40"
          className="h-8 w-auto"
          role="img"
          aria-label="LG"
        >
          <circle cx="24" cy="20" r="14" fill="#A50034" />
          <path
            d="M24 10a10 10 0 1 0 10 10h-6v-2.4h3.4A7.6 7.6 0 1 1 24 12.4V10Zm-1.2 4.5v7.8h4.6v-2h-2.5v-5.8h-2.1Z"
            fill="#FFFFFF"
          />
          <circle cx="19.8" cy="15.8" r="1.35" fill="#FFFFFF" />
          <text
            x="45"
            y="27"
            fill="#334155"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
            fontSize="21"
            fontWeight="800"
            letterSpacing="-0.5"
          >
            LG
          </text>
        </svg>
      );

    case "Samsung":
      return (
        <svg
          viewBox="0 0 148 40"
          className="h-8 w-auto"
          role="img"
          aria-label="Samsung"
        >
          <ellipse
            cx="74"
            cy="20"
            rx="66"
            ry="15"
            transform="rotate(-4 74 20)"
            fill="#1428A0"
          />
          <text
            x="74"
            y="24.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
            fontSize="14.5"
            fontWeight="900"
            letterSpacing="1.6"
          >
            SAMSUNG
          </text>
        </svg>
      );

    case "Whirlpool":
      return (
        <svg
          viewBox="0 0 148 40"
          className="h-8 w-auto"
          role="img"
          aria-label="Whirlpool"
        >
          <circle
            cx="24"
            cy="20"
            r="12"
            fill="none"
            stroke="#D99B00"
            strokeWidth="3.2"
          />
          <path
            d="M14 25 L36 12"
            stroke="#D99B00"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <text
            x="38"
            y="25"
            fill="#0F172A"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
            fontSize="17"
            fontWeight="800"
            letterSpacing="-0.4"
          >
            Whirlpool
          </text>
        </svg>
      );

    case "Godrej":
      return (
        <svg
          viewBox="0 0 132 40"
          className="h-8 w-auto"
          role="img"
          aria-label="Godrej"
        >
          <path
            d="M14 26c4-9 12-14 20-12"
            fill="none"
            stroke="#0077B6"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M14 26c6-3 14-3 22-1"
            fill="none"
            stroke="#D81B60"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <text
            x="40"
            y="26"
            fill="#B91C1C"
            fontFamily="Georgia, ui-serif, serif"
            fontSize="21"
            fontWeight="700"
            fontStyle="italic"
          >
            Godrej
          </text>
        </svg>
      );

    case "Haier":
      return (
        <svg
          viewBox="0 0 120 40"
          className="h-8 w-auto"
          role="img"
          aria-label="Haier"
        >
          <text
            x="60"
            y="26.5"
            textAnchor="middle"
            fill="#0C5CA8"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
            fontSize="23"
            fontWeight="900"
            letterSpacing="-0.5"
          >
            Haier
          </text>
          <rect x="28" y="30" width="64" height="2.5" rx="1.25" fill="#E11D48" />
        </svg>
      );

    case "Bosch":
      return (
        <svg
          viewBox="0 0 136 40"
          className="h-8 w-auto"
          role="img"
          aria-label="Bosch"
        >
          <circle
            cx="22"
            cy="20"
            r="12"
            fill="none"
            stroke="#64748B"
            strokeWidth="2.4"
          />
          <rect x="16" y="13" width="12" height="14" rx="2" fill="none" stroke="#64748B" strokeWidth="2.2" />
          <line x1="22" y1="9" x2="22" y2="31" stroke="#64748B" strokeWidth="2" />
          <text
            x="41"
            y="26"
            fill="#DC2626"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
            fontSize="19"
            fontWeight="900"
            letterSpacing="0.8"
          >
            BOSCH
          </text>
        </svg>
      );

    case "Voltas Beko":
      return (
        <svg
          viewBox="0 0 154 40"
          className="h-8 w-auto"
          role="img"
          aria-label="Voltas Beko"
        >
          <text
            x="10"
            y="25"
            fill="#003B73"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
            fontSize="15.5"
            fontWeight="900"
            letterSpacing="0.4"
          >
            VOLTAS
          </text>
          <rect x="78" y="9" width="2" height="21" fill="#CBD5E1" />
          <text
            x="87"
            y="25.5"
            fill="#0284C7"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
            fontSize="18"
            fontWeight="900"
            letterSpacing="-0.4"
          >
            beko
          </text>
        </svg>
      );

    case "Panasonic":
      return (
        <svg
          viewBox="0 0 156 40"
          className="h-8 w-auto"
          role="img"
          aria-label="Panasonic"
        >
          <text
            x="78"
            y="26"
            textAnchor="middle"
            fill="#0F58A8"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
            fontSize="20"
            fontWeight="900"
            letterSpacing="-0.4"
          >
            Panasonic
          </text>
        </svg>
      );

    case "Hitachi":
      return (
        <svg
          viewBox="0 0 144 40"
          className="h-8 w-auto"
          role="img"
          aria-label="Hitachi"
        >
          <text
            x="72"
            y="26"
            textAnchor="middle"
            fill="#DC2626"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
            fontSize="19.5"
            fontWeight="900"
            letterSpacing="1.6"
          >
            HITACHI
          </text>
          <line x1="22" y1="30.5" x2="122" y2="30.5" stroke="#0F172A" strokeWidth="2" />
        </svg>
      );

    case "Kelvinator":
      return (
        <svg
          viewBox="0 0 152 40"
          className="h-8 w-auto"
          role="img"
          aria-label="Kelvinator"
        >
          <rect x="10" y="9" width="22" height="22" rx="5" fill="#004C97" />
          <path
            d="M17 14v12m0-6 6-6m-4 4.5 5 7.5"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="38"
            y="25.5"
            fill="#004C97"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
            fontSize="17.5"
            fontWeight="800"
            letterSpacing="-0.3"
          >
            Kelvinator
          </text>
        </svg>
      );
  }
}
