export type Partner = {
  name: string;
  /** Path under /public. */
  logo: string;
};

const p = (name: string, file: string): Partner => ({ name, logo: `/images/partners/${file}` });

// Order matches the partner strip on the company letterhead.
export const partners: Partner[] = [
  p("HP", "hp.svg"),
  p("ASUS", "asus.png"),
  p("Dell", "dell.png"),
  p("Lenovo", "lenovo.svg"),
  p("Seagate", "seagate.svg"),
  p("SanDisk", "sandisk.svg"),
  p("Canon", "canon.svg"),
  p("Epson", "epson.svg"),
  p("Securus", "securus.png"),
  p("Prama", "prama.png"),
  p("CP Plus", "cpplus.png"),
  p("hi-safe", "hisafe.png"),
  p("Finolex Cables Limited", "finolex.png"),
  p("D-Link", "dlink.svg"),
  p("Lapcare", "lapcare.png"),
  p("Intel", "intel.svg"),
  p("Godrej", "godrej.png"),
  p("Haier", "haier.png"),
  p("Voltas", "voltas.png"),
  p("Mitsubishi Heavy Industries", "mitsubishi.svg"),
  p("Microtek", "microtek.svg"),
  p("Onida", "onida.svg"),
  p("Samsung", "samsung.svg"),
  p("LG", "lg.svg"),
];
