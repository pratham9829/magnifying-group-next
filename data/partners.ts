export type Partner = {
  name: string;
  /** Path under /public. */
  logo: string;
};

const p = (name: string, file: string): Partner => ({ name, logo: `/images/partners/${file}` });

// Order matches the partner strip on the company letterhead.
export const partners: Partner[] = [
  p("HP", "hp.svg"),
  p("ASUS", "asus.svg"),
  p("Dell", "dell.svg"),
  p("Lenovo", "lenovo.svg"),
  p("Seagate", "seagate.svg"),
  p("SanDisk", "sandisk.svg"),
  p("Canon", "canon.svg"),
  p("Epson", "epson.svg"),
  p("Securus", "securus.png"),
  p("Prama", "prama.png"),
  p("CP Plus", "cpplus.png"),
  p("hi-safe", "hisafe.png"),
  p("Finolex Cables Limited", "finolex.svg"),
  p("D-Link", "dlink.svg"),
  p("Lapcare", "lapcare.png"),
  p("Intel", "intel.svg"),
  p("Godrej", "godrej.svg"),
  p("Haier", "haier.svg"),
  p("Voltas", "voltas.svg"),
  p("Mitsubishi Heavy Industries", "mitsubishi.svg"),
  p("Microtek", "microtek.svg"),
  p("Onida", "onida.svg"),
  p("Samsung", "samsung.svg"),
  p("LG", "lg.svg"),
];
