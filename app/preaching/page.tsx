"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/footer";
import Container from "@/components/Container";

const allPreaching = [
  {
    title: "Preaching Service — JCNA Ministry",
    embedId: "p3LQ91OYZjw",
    si: "lXKM7uPWbsOPc82i",
  },
];

const PreachingPage = () => {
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
              Preaching
            </h1>
            <p
              className="font-dm"
              style={{ fontSize: 13, color: "#4A7C2F", lineHeight: 1.7 }}
            >
              Preaching is the central part of our worship service where the
              assigned preacher delivers a message based on a selected topic,
              inspiring the congregation to grow in faith and live according to
              God&apos;s Word.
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

      {/* MORE PREACHING */}
      <section className="py-10 sm:py-16">
        <Container>
          {/* Back button */}
          <div className="mb-8 sm:mb-10">
            <Link
              href="/WhatWeDo?tab=church-service&item=preaching"
              className="font-dm inline-flex items-center gap-2"
              style={{
                fontSize: "clamp(12px, 2.5vw, 14px)",
                color: "#2D5016",
                textDecoration: "none",
                borderBottom: "1px solid #C5D09B",
                paddingBottom: "2px",
                letterSpacing: "0.08em",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              Back to Preaching
            </Link>
          </div>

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
              More Preaching
            </h2>
            <div className="mx-auto my-3 w-[170px] h-[1px] bg-[#2D5016]" />
          </div>

          {/* Video grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
            {allPreaching.map((video, i) => (
              <div key={i} className="flex flex-col items-center">
                <div
                  className="w-full rounded-[30px] overflow-hidden border border-[#6AAD4F]"
                  style={{ aspectRatio: "16/10" }}
                >
                  <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${video.embedId}?si=${video.si}`}
                    title={video.title}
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
                  {video.title}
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

export default PreachingPage;
