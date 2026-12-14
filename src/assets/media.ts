import type { MediaKey } from '../types/academy';

export const MEDIA_ASSETS: Record<
  MediaKey,
  { src: string; alt: string; captionBn: string }
> = {
  hero: {
    src: '/src/assets/images/hero_electronics_workbench_1797217065943.jpg',
    alt: 'Professional electronics engineering workbench with digital oscilloscope, multimeter, breadboard, and soldering station',
    captionBn: 'ইলেকট্রনিক্স ল্যাব ওয়ার্কবেঞ্চ: অসিলোস্কোপ, মাল্টিমিটার ও ব্রেডবোর্ড',
  },
  passive: {
    src: '/src/assets/images/components_passive_kit_1797217059720.jpg',
    alt: 'Passive electronic components including carbon and metal film resistors, electrolytic and ceramic capacitors, toroidal inductor, and trimmer potentiometer',
    captionBn: 'প্যাসিভ কম্পোনেন্টস: রেজিস্টর, ক্যাপাসিটর, ইন্ডাক্টর ও পটেনশিওমিটার',
  },
  semiconductor: {
    src: '/src/assets/images/semiconductor_ic_board_1797217056819.jpg',
    alt: 'Semiconductor components mounted on blue PCB including TO-220 MOSFET with heatsink, TO-92 NPN transistors, 555 timer IC, and rectifier diodes',
    captionBn: 'সেমিকন্ডাক্টর ও আইসি: MOSFET, ট্রানজিস্টর, NE555 ও ডায়োড',
  },
  instruments: {
    src: '/src/assets/images/lab_instruments_bench_1797217058866.jpg',
    alt: 'Electronics measurement instruments including digital multimeter, digital storage oscilloscope displaying square wave, and regulated DC bench power supply',
    captionBn: 'পরিমাপ যন্ত্রপাতি: ডিজিটাল মাল্টিমিটার, অসিলোস্কোপ ও ডিসি পাওয়ার সাপ্লাই',
  },
  pcbRepair: {
    src: '/src/assets/images/pcb_soldering_repair_1797217058724.jpg',
    alt: 'Precision PCB soldering and surface-mount rework using temperature-controlled soldering iron, tweezers, flux, and magnifying work lamp',
    captionBn: 'পিসিবি সোল্ডারিং, এসএমডি রিওয়ার্ক এবং ট্রাবলশুটিং ওয়ার্কশপ',
  },
  projects: {
    src: '/src/assets/images/microcontroller_project_lab_1797217064913.jpg',
    alt: 'Microcontroller electronics project on breadboard with Arduino Nano, 16x2 blue LCD display, relay module, LDR sensor, and indicator LEDs',
    captionBn: 'প্র্যাকটিক্যাল প্রজেক্ট ল্যাব: মাইক্রোকন্ট্রোলার, সেন্সর, রিলে ও এলসিডি ইন্টারফেস',
  },
};
