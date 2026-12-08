"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/footer";
import Container from "@/components/Container";

const allTestimonies = [
  {
    name: "Beloved Sis. Rutchie Armenion",
    // ⚠️ PLACEHOLDER — replace with her actual testimony description.
    desc: "God stepped into her story in a way only He could. Her journey stands as a living proof that His grace leaves nothing unchanged.",
    embedId: "ne0QFV6YMmQ",
    si: "icV90GQFUl5TZwG1",
  },
  {
    name: "Beloved Sis. Lita Ebo",
    desc: "She encountered a God who is faithful in every season. Her story is a quiet but powerful witness to what happens when you trust Him with everything.",
    embedId: "YcTsAqGQKcw",
    si: "Rg-uOGrh_pQT2qku",
  },
  {
    name: "Beloved Bro. Eduard Ducay",
    // ⚠️ GENERAL DESCRIPTION — replace with his actual testimony description.
    desc: "God's faithfulness shines through his story. Watch how the Lord worked in his life and brought hope, purpose, and peace along the way.",
    embedId: "Zq7RRafX97M",
    si: "mvTR26jzaKetEoaR",
  },
  {
    name: "Beloved Sis. Eileen Genson",
    // ⚠️ GENERAL DESCRIPTION — replace with her actual testimony description.
    desc: "Her testimony is a reminder that God's grace meets us in every season. Hear how the Lord has been faithful and present in her life.",
    embedId: "VJJp8CU9j8M",
    si: "58oodAaSdGV6sbJx",
  },
  {
    name: "Beloved Bro. Ricwarren Cornelio",
    // ⚠️ GENERAL DESCRIPTION — replace with his actual testimony description.
    desc: "A story of a God who is near and always at work. Hear how the Lord touched his life and strengthened his faith.",
    embedId: "XdvqhxxgQlg",
    si: "AQBoHfq3C2lmshXi",
  },
];

const TestimoniesPage = () => {
  return (
    <div className="w-full bg-[#F6F8F1] min-h-screen">
      <Navbar />

      {/* HERO SECTION */}
      <div className="w-full border-b border-[#C5D09B]">
        <Container className="flex flex-col md:flex-row">
          {/* Left text */}
          <div className="w-full md:w-1/2 py-10 sm:py-12 flex flex-col justify-center md:border-r border-b md:border-b-0 border-[#C5D09B]">
            <h1
              className="font-cormorant"
              style={{
                fontSize: "clamp(28px, 5vw, 40px)",
                color: "#D4A017",
                letterSpacing: "0.12em",
                fontWeight: 500,
                lineHeight: 1,
                marginBottom: 20,
              }}
            >
              Testimonies
            </h1>
            <p
              className="font-dm"
              style={{ fontSize: 13, color: "#4A7C2F", lineHeight: 1.7 }}
            >
              We would love to welcome you! Join us at our church and experience a
              Christ-centered community filled with worship, fellowship, and faith.
            </p>
          </div>

          {/* Right image */}
          <div className="w-full md:w-1/2 overflow-hidden" style={{ minHeight: 200 }}>
            <img
              src="/church-photo.jpg"
              alt="Church"
              className="w-full h-full object-cover"
              style={{ minHeight: 200 }}
            />
          </div>
        </Container>
      </div>

      {/* MORE TESTIMONIES */}
      <section className="py-10 sm:py-16">
        <Container>
          {/* Header */}
          <div className="text-center mb-10 sm:mb-14">
            <h2
              className="font-cormorant italic"
              style={{
                fontSize: "clamp(28px, 5vw, 40px)",
                color: "#2D5016",
                fontWeight: 500,
              }}
            >
              More Testimonies
            </h2>
            <div className="mx-auto my-3 w-[170px] h-[1px] bg-[#2D5016]" />
            <p className="font-dm" style={{ fontSize: 13, color: "#4A7C2F" }}>
              Real Stories. Real Faith. Real Transformation.
            </p>
          </div>

          {/* Grid — 1 col on mobile, 2 on sm, 3 on lg */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
            {allTestimonies.map((card, i) => (
              <div key={i} className="flex flex-col items-center">
                {/* YouTube embed */}
                <div
                  className="w-full rounded-[30px] overflow-hidden border border-[#6AAD4F]"
                  style={{ aspectRatio: "16/10" }}
                >
                  <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${card.embedId}?si=${card.si}`}
                    title={`${card.name} testimony`}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    style={{ display: "block" }}
                  />
                </div>

                <p
                  className="mt-4 font-cormorant text-center"
                  style={{
                    fontSize: "clamp(18px, 4vw, 22px)",
                    color: "#2D5016",
                    fontWeight: 500,
                  }}
                >
                  {card.name}
                </p>

                <p
                  className="mt-2 font-dm text-center"
                  style={{
                    fontSize: "clamp(11px, 3vw, 12px)",
                    color: "#4A7C2F",
                    lineHeight: 1.6,
                  }}
                >
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
};

export default TestimoniesPage;
