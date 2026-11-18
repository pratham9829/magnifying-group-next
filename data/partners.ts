export type Partner = {
  name: string;
  /** Path under /public. Leave empty to show a styled wordmark until an official logo file is added. */
  logo?: string;
  /** Wordmark colour used when no logo file is available. */
  color?: string;
};

export const partners: Partner[] = [
  { name: "HP", logo: "/images/partners/hp.svg" },
  { name: "ASUS", logo: "/images/partners/asus.svg" },
  { name: "Dell", logo: "/images/partners/dell.svg" },
  { name: "Lenovo", logo: "/images/partners/lenovo.svg" },
  { name: "Seagate", logo: "/images/partners/seagate.svg" },
  { name: "SanDisk", logo: "/images/partners/sandisk.svg" },
  { name: "Canon", logo: "/images/partners/canon.svg" },
  { name: "Epson", logo: "/images/partners/epson.svg" },
  { name: "Securus", color: "#C8102E" },
  { name: "Prama", color: "#1B3A6B" },
  { name: "CP PLUS", color: "#D7141A" },
  { name: "hi-safe", color: "#B5121B" },
  { name: "Finolex", color: "#0057A8" },
  { name: "D-Link", logo: "/images/partners/dlink.svg" },
  { name: "Lapcare", color: "#3A3A3A" },
  { name: "Intel", logo: "/images/partners/intel.svg" },
  { name: "Godrej", logo: "/images/partners/godrej.svg" },
  { name: "Haier", logo: "/images/partners/haier.svg" },
  { name: "Voltas", logo: "/images/partners/voltas.svg" },
  { name: "Mitsubishi Electric", logo: "/images/partners/mitsubishi.svg" },
  { name: "Microtek", color: "#0A3D91" },
  { name: "Onida", color: "#D71920" },
  { name: "Samsung", logo: "/images/partners/samsung.svg" },
  { name: "LG", logo: "/images/partners/lg.svg" },
];
