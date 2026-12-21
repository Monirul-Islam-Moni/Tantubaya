export type NavSubItem = {
  readonly label: string;
  readonly href: string;
  readonly description: string;
};

export type NavItem =
  | {
      readonly type: "link";
      readonly label: string;
      readonly href: string;
    }
  | {
      readonly type: "menu";
      readonly label: string;
      readonly href: string;
      readonly items: readonly NavSubItem[];
    };

export const primaryNavigation: readonly NavItem[] = [
  {
    type: "menu",
    label: "Shop",
    href: "/collections",
    items: [
      {
        label: "Collections",
        href: "/collections",
        description: "Sarees, handloom yardage, and woven pieces.",
      },
      {
        label: "Planned Textile Houses",
        href: "/collections#new-arrivals",
        description: "Preview the collection families currently in development.",
      },
    ],
  },
  {
    type: "link",
    label: "Our Story",
    href: "/story",
  },
  {
    type: "link",
    label: "Contact",
    href: "/contact",
  },
] as const;
