"use client";
import { useState } from "react";
import Image from "next/image";
import Footer from "../components/Footer";
import NavBar from "../components/NavBar";

type Photo = {
  src: string;
  caption: string;
  category: string;
  aspect: string;
};

const photos: Photo[] = [
  // Classrooms
  { src: "/campus/classroom-students-1.jpg", caption: "Classroom in session", category: "Classrooms", aspect: "aspect-square" },
  { src: "/campus/classroom-students-2.jpg", caption: "Secondary classroom", category: "Classrooms", aspect: "aspect-[3/4]" },
  { src: "/campus/nursery-pupils-in-class.jpg", caption: "Nursery pupils at their lesson", category: "Classrooms", aspect: "aspect-[3/2]" },
  { src: "/campus/teacher-with-students.jpg", caption: "A teacher with students", category: "Classrooms", aspect: "aspect-square" },

  // Student activities
  { src: "/campus/debate-club.jpg", caption: "Debate club", category: "Student activities", aspect: "aspect-[4/5]" },
  { src: "/campus/young-scholars-club.jpg", caption: "Young Scholars Club", category: "Student activities", aspect: "aspect-square" },
  { src: "/campus/field-activity.jpg", caption: "Field activity", category: "Student activities", aspect: "aspect-[3/2]" },
  { src: "/campus/student-model-project.jpg", caption: "A student's award winning model of the College", category: "Student activities", aspect: "aspect-[3/4]" },

  // Campus grounds
  { src: "/campus/morning-assembly.jpg", caption: "Morning assembly", category: "Campus grounds", aspect: "aspect-[3/4]" },
  { src: "/campus/girls-section-assembly.jpg", caption: "Girls' section assembly", category: "Campus grounds", aspect: "aspect-square" },
  { src: "/campus/campus-compound.jpg", caption: "The College compound", category: "Campus grounds", aspect: "aspect-[3/2]" },
  { src: "/campus/campus-mosque.jpg", caption: "The campus mosque", category: "Campus grounds", aspect: "aspect-[4/5]" },
  { src: "/campus/assembly-hall.jpg", caption: "Al Faruq Hall", category: "Campus grounds", aspect: "aspect-square" },
  { src: "/campus/open-field.jpg", caption: "The open field", category: "Campus grounds", aspect: "aspect-[3/2]" },
  { src: "/campus/plantation.jpg", caption: "The College plantation", category: "Campus grounds", aspect: "aspect-[3/4]" },
];

const categories = ["All", "Classrooms", "Student activities", "Campus grounds"];

export default function CampusLifePage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPhotos =
    activeCategory === "All"
      ? photos
      : photos.filter((p) => p.category === activeCategory);

  return (
    <main className="bg-[#F0EDE8] text-[#080C0A]">
      <NavBar />

      {/* HERO */}
      <section className="bg-[#080C0A] px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A03D] sm:text-sm">
            A day at El-Kanemi
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-[1.1] text-[#F0EDE8] sm:text-5xl">
            Campus Life
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#F0EDE8]/75 sm:text-lg">
            Classrooms and courtyards, morning assembly and student clubs, a
            look at what daily life on campus actually looks like.
          </p>
        </div>
      </section>

      {/* CATEGORY LABELS */}
      <section className="bg-white px-4 pt-10 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={
                  activeCategory === cat
                    ? "rounded-full bg-[#0F5A42] px-5 py-2 text-xs font-semibold text-[#F0EDE8] transition-colors focus:outline-none focus:ring-2 focus:ring-[#0F5A42] focus:ring-offset-2 sm:text-sm"
                    : "rounded-full border border-[#080C0A]/15 px-5 py-2 text-xs font-semibold text-[#080C0A]/60 transition-colors hover:border-[#0F5A42] hover:text-[#0F5A42] focus:outline-none focus:ring-2 focus:ring-[#0F5A42] focus:ring-offset-2 sm:text-sm"
                }
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* MASONRY GALLERY — real photography */}
      <section className="bg-white px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-6xl">
          {filteredPhotos.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-[#080C0A]/40">No photos in this category yet.</p>
            </div>
          ) : (
            <div className="columns-2 gap-4 transition-opacity duration-300 sm:columns-3 sm:gap-5 md:columns-4">
              {filteredPhotos.map((photo, index) => (
                <div
                  key={photo.src}
                  className={`group relative mb-4 break-inside-avoid overflow-hidden rounded-2xl bg-[#080C0A]/5 shadow-sm sm:mb-5 ${photo.aspect}`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.caption}
                    fill
                    sizes="(min-width: 768px) 25vw, (min-width: 640px) 33vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    loading={index < 6 ? "eager" : "lazy"}
                    priority={index < 6}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080C0A]/70 via-transparent to-transparent" />
                  <div className="absolute inset-0 flex items-end p-4">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-[#F0EDE8]/70">
                        {photo.category}
                      </p>
                      <p className="mt-1 font-serif text-sm leading-snug text-[#F0EDE8] sm:text-base">
                        {photo.caption}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* A DAY IN THE LIFE — brief narrative strip */}
      <section className="bg-[#F0EDE8] px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-[#0F5A42]">
            A typical day
          </p>
          <h2 className="mt-3 text-center font-serif text-2xl text-[#080C0A] sm:text-3xl">
            From Fajr to lights out
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {[
              {
                time: "Early morning",
                body: "Boarding students rise for Fajr prayer and Qur'an recitation before breakfast and the start of classes.",
              },
              {
                time: "Through the day",
                body: "Academic classes run alongside Islamic and Arabic studies, with breaks for prayer woven into the schedule.",
              },
              {
                time: "Evening",
                body: "Prep time, hostel activities, and evening recitation close out the day before lights out.",
              },
            ].map((block) => (
              <div key={block.time} className="rounded-2xl bg-white p-6 shadow-sm sm:p-7">
                <h3 className="font-serif text-lg text-[#080C0A]">{block.time}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#080C0A]/65">
                  {block.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0F5A42] px-4 py-14 text-center sm:px-6 sm:py-20">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-serif text-2xl text-[#F0EDE8] sm:text-3xl">
            See it for yourself
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[#F0EDE8]/80">
            The best way to understand campus life is to visit. Get in touch
            to arrange a tour with the admissions office.
          </p>
          <a
            href="/contact"
            className="mt-8 inline-block rounded-full bg-[#C9A03D] px-8 py-3.5 text-sm font-semibold text-[#080C0A] transition hover:bg-[#C9A03D]/90"
          >
            Arrange a visit
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}