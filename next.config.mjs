/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 78, 80, 82, 85, 90],
    deviceSizes: [640, 828, 1080, 1200, 1600],
    imageSizes: [64, 96, 128, 256, 384],
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/roacutelunk.html", destination: "/", permanent: true },
      { source: "/bemutatkozaacutes.html", destination: "/", permanent: true },
      { source: "/szent-arnold.html", destination: "/hu/community#heritage", permanent: true },
      { source: "/verbitaacutek.html", destination: "/hu/community#heritage", permanent: true },
      { source: "/csoportos-programok.html", destination: "/hu/retreats", permanent: true },
      { source: "/meacutecs.html", destination: "/hu/retreats", permanent: true },
      { source: "/cursillo.html", destination: "/hu/retreats", permanent: true },
      { source: "/lelki-napok-diaacutekoknak.html", destination: "/hu/retreats", permanent: true },
      { source: "/tovaacutebbkeacutepzeacutesek.html", destination: "/hu/retreats", permanent: true },
      { source: "/egyeacuteni-programok.html", destination: "/hu/retreats", permanent: true },
      { source: "/elcsendesedeacutesi-lelkigyakorlat.html", destination: "/hu/retreats", permanent: true },
      { source: "/vezetett-lelkigyakorlat.html", destination: "/hu/retreats", permanent: true },
      { source: "/gyoacutenaacutesi-lehet337seacuteg.html", destination: "/hu/contact?tab=confession#register", permanent: true },
      { source: "/gyoacutenaacutesi-lehet337seacuteg1.html", destination: "/hu/contact?tab=confession#register", permanent: true },
      { source: "/lelki-beszeacutelgeteacutes.html", destination: "/hu/contact?tab=spiritual#register", permanent: true },
      { source: "/lelki-beszeacutelgeteacutes1.html", destination: "/hu/contact?tab=spiritual#register", permanent: true },
      { source: "/budapestieknek.html", destination: "/hu/retreats", permanent: true },
      { source: "/misszioacutes-baraacutetok-talaacutelkozoacuteja.html", destination: "/hu/community", permanent: true },
      { source: "/keacutepek.html", destination: "/hu/house", permanent: true },
      { source: "/szobaacutek.html", destination: "/hu/house#rooms", permanent: true },
      { source: "/ebeacutedl337.html", destination: "/hu/house#dining", permanent: true },
      { source: "/kaacutepolna.html", destination: "/hu/house#chapel", permanent: true },
      { source: "/el337adoacutetermek.html", destination: "/hu/house#halls", permanent: true },
      { source: "/egyeacuteb-helyiseacutegek.html", destination: "/hu/house#dining", permanent: true },
      { source: "/haacutezon-kiacutevuumll.html", destination: "/hu/house#garden", permanent: true },
      { source: "/aacuterak.html", destination: "/hu/rates", permanent: true },
      { source: "/eleacuterhet337seacuteg1.html", destination: "/hu/contact", permanent: true },
      { source: "/ideacutezetek.html", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
