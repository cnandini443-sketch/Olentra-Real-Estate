"use client";

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";

type RoomName =
  | "Living & Kitchen"
  | "Bedroom"
  | "Bathroom"
  | "Balcony";

function Building({
  selectedFloor,
  setSelectedFloor,
}: {
  selectedFloor: number;
  setSelectedFloor: (floor: number) => void;
}) {
  return (
    <group>
      <mesh position={[0, -0.25, 0]}>
        <boxGeometry args={[5, 0.5, 4]} />
        <meshStandardMaterial color="#b5a58a" />
      </mesh>

      {Array.from({ length: 12 }, (_, i) => (
        <group key={i} position={[0, i * 0.55, 0]}>
          <mesh onClick={() => setSelectedFloor(i + 1)}>
            <boxGeometry args={[3.5, 0.48, 2.8]} />
            <meshStandardMaterial
              color={selectedFloor === i + 1 ? "#FFD700" : "#52616B"}
              emissive={selectedFloor === i + 1 ? "#D9A441" : "#000000"}
              emissiveIntensity={selectedFloor === i + 1 ? 1.5 : 0}
              metalness={0.25}
              roughness={0.3}
            />
          </mesh>

          <mesh position={[0, 0, 1.43]}>
            <boxGeometry args={[3.2, 0.3, 0.08]} />
            <meshStandardMaterial color="#263b48" />
          </mesh>

          <mesh position={[0, -0.22, 1.5]}>
            <boxGeometry args={[3.8, 0.08, 0.7]} />
            <meshStandardMaterial color="#d0b88e" />
          </mesh>
        </group>
      ))}

      <mesh position={[0, 6.7, 0]}>
        <boxGeometry args={[3.8, 0.25, 3]} />
        <meshStandardMaterial color="#c6a66c" />
      </mesh>

      <mesh position={[0, -0.55, 0]}>
        <boxGeometry args={[12, 0.12, 10]} />
        <meshStandardMaterial color="#53604b" />
      </mesh>
    </group>
  );
}

function RoomScene({ room }: { room: RoomName }) {
  const bedroom = room === "Bedroom";
  const bathroom = room === "Bathroom";
  const balcony = room === "Balcony";

  return (
    <group>
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8, 8]} />
        <meshStandardMaterial color="#c8b99f" />
      </mesh>

      <mesh position={[0, 2, -4]}>
        <boxGeometry args={[8, 4, 0.15]} />
        <meshStandardMaterial color="#e8dfd0" />
      </mesh>

      <mesh position={[-4, 2, 0]}>
        <boxGeometry args={[0.15, 4, 8]} />
        <meshStandardMaterial color="#d8cbb8" />
      </mesh>

      <mesh position={[4, 2, 0]}>
        <boxGeometry args={[0.15, 4, 8]} />
        <meshStandardMaterial color="#eee6da" />
      </mesh>

      {bedroom ? (
        <>
          {/* BEDROOM - BED */}
          <mesh position={[0, 0.45, -1.5]}>
            <boxGeometry args={[2.8, 0.5, 3.5]} />
            <meshStandardMaterial color="#8b735d" />
          </mesh>

          <mesh position={[0, 0.75, -1.5]}>
            <boxGeometry args={[2.7, 0.15, 3.3]} />
            <meshStandardMaterial color="#f3eee5" />
          </mesh>

          <mesh position={[0, 0.95, -2.65]}>
            <boxGeometry args={[2.5, 0.3, 0.6]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>

          {[-1.8, 1.8].map((x) => (
            <mesh key={x} position={[x, 0.4, -2]}>
              <boxGeometry args={[0.65, 0.8, 0.7]} />
              <meshStandardMaterial color="#765b43" />
            </mesh>
          ))}

          <mesh position={[-2.8, 1.3, 1]}>
            <boxGeometry args={[1.1, 2.6, 1.5]} />
            <meshStandardMaterial color="#75583e" />
          </mesh>

          <mesh position={[0, 2.3, -3.88]}>
            <boxGeometry args={[2.2, 1.5, 0.05]} />
            <meshStandardMaterial color="#91b8c8" />
          </mesh>
        </>
      ) : bathroom ? (
        <>
          {/* BATHROOM - BATHTUB */}
          <mesh position={[-1.5, 0.35, -2]}>
            <boxGeometry args={[2.4, 0.65, 1.3]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>

          <mesh position={[-1.5, 0.68, -2]}>
            <boxGeometry args={[2.1, 0.08, 1]} />
            <meshStandardMaterial color="#b8dce3" />
          </mesh>

          {/* WASH BASIN */}
          <mesh position={[2, 0.8, -2]}>
            <boxGeometry args={[1.1, 0.15, 0.7]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>

          <mesh position={[2, 0.4, -2]}>
            <boxGeometry args={[0.8, 0.8, 0.5]} />
            <meshStandardMaterial color="#b9b9b9" />
          </mesh>

          {/* MIRROR */}
          <mesh position={[2, 1.9, -3.8]}>
            <boxGeometry args={[1.2, 1.5, 0.08]} />
            <meshStandardMaterial
              color="#9fc5ce"
              metalness={0.6}
              roughness={0.2}
            />
          </mesh>

          {/* TOILET */}
          <mesh position={[-2, 0.35, 1]}>
            <cylinderGeometry args={[0.45, 0.5, 0.55, 32]} />
            <meshStandardMaterial color="#f8f8f8" />
          </mesh>

          <mesh position={[-2, 0.65, 1]}>
            <cylinderGeometry args={[0.48, 0.48, 0.12, 32]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>

          {/* SHOWER GLASS */}
          <mesh position={[0, 1.4, 1.5]}>
            <boxGeometry args={[0.06, 2.6, 2]} />
            <meshStandardMaterial
              color="#b9dce3"
              transparent
              opacity={0.35}
            />
          </mesh>

          <mesh position={[0, 2.7, 1.5]}>
            <cylinderGeometry args={[0.15, 0.15, 0.08, 24]} />
            <meshStandardMaterial color="#c5a46d" />
          </mesh>
        </>
      ) : balcony ? (
        <>
          {/* BALCONY FLOOR */}
          <mesh position={[0, 0.12, 0]}>
            <boxGeometry args={[7, 0.15, 5]} />
            <meshStandardMaterial color="#c9b9a2" />
          </mesh>

          {/* GLASS RAILING */}
          <mesh position={[0, 1.1, -2.35]}>
            <boxGeometry args={[7, 1.8, 0.08]} />
            <meshStandardMaterial
              color="#a9d4dc"
              transparent
              opacity={0.4}
            />
          </mesh>

          {[-3, 0, 3].map((x) => (
            <mesh key={x} position={[x, 1.1, -2.3]}>
              <boxGeometry args={[0.08, 2, 0.12]} />
              <meshStandardMaterial color="#b99a68" metalness={0.6} />
            </mesh>
          ))}

          {/* BALCONY TABLE */}
          <mesh position={[0, 0.75, 0]}>
            <cylinderGeometry args={[0.65, 0.65, 0.12, 32]} />
            <meshStandardMaterial color="#805d42" />
          </mesh>

          <mesh position={[0, 0.4, 0]}>
            <cylinderGeometry args={[0.12, 0.12, 0.7, 16]} />
            <meshStandardMaterial color="#805d42" />
          </mesh>

          {/* CHAIRS */}
          {[-1.3, 1.3].map((x) => (
            <group key={x} position={[x, 0, 0.5]}>
              <mesh position={[0, 0.55, 0]}>
                <boxGeometry args={[0.8, 0.12, 0.8]} />
                <meshStandardMaterial color="#b99a78" />
              </mesh>

              <mesh position={[0, 1, -0.32]}>
                <boxGeometry args={[0.8, 1, 0.12]} />
                <meshStandardMaterial color="#b99a78" />
              </mesh>
            </group>
          ))}

          {/* PLANTERS */}
          {[-2.8, 2.8].map((x) => (
            <group key={x} position={[x, 0, -1]}>
              <mesh position={[0, 0.35, 0]}>
                <cylinderGeometry args={[0.4, 0.3, 0.7, 24]} />
                <meshStandardMaterial color="#9b7154" />
              </mesh>

              <mesh position={[0, 1, 0]}>
                <sphereGeometry args={[0.65, 16, 16]} />
                <meshStandardMaterial color="#477b4d" />
              </mesh>
            </group>
          ))}
        </>
      ) : (
        <>
          {/* LIVING ROOM */}
          <mesh position={[-1.5, 0.55, -2]}>
            <boxGeometry args={[3, 1, 1.1]} />
            <meshStandardMaterial color="#9a8068" />
          </mesh>

          <mesh position={[-1.5, 1.1, -2.45]}>
            <boxGeometry args={[3, 0.5, 0.3]} />
            <meshStandardMaterial color="#b49a7d" />
          </mesh>

          <mesh position={[0, 0.4, 0]}>
            <boxGeometry args={[2, 0.15, 1.2]} />
            <meshStandardMaterial color="#74543b" />
          </mesh>

          <mesh position={[2.8, 0.55, -2]}>
            <boxGeometry args={[1.5, 1.1, 0.6]} />
            <meshStandardMaterial color="#765b43" />
          </mesh>

          <mesh position={[2.8, 1.7, -2.1]}>
            <boxGeometry args={[1.4, 1, 0.1]} />
            <meshStandardMaterial color="#182326" />
          </mesh>

          <mesh position={[-2.7, 0.5, 1.5]}>
            <boxGeometry args={[1.8, 1, 2.5]} />
            <meshStandardMaterial color="#e1d6c5" />
          </mesh>

          <mesh position={[-2.7, 1.05, 1.5]}>
            <boxGeometry args={[1.9, 0.12, 2.6]} />
            <meshStandardMaterial color="#716354" />
          </mesh>

          <mesh position={[1.2, 0.55, 2]}>
            <boxGeometry args={[1.5, 0.15, 1.2]} />
            <meshStandardMaterial color="#805d42" />
          </mesh>
        </>
      )}

      <ambientLight intensity={1.5} />
      <directionalLight position={[4, 7, 5]} intensity={2.5} />
    </group>
  );
}

function RoomTour({ room }: { room: RoomName }) {
  return (
    <div className="h-[420px] w-full overflow-hidden bg-[#aebbc0] md:h-[550px]">
      <Canvas camera={{ position: [6, 4, 7], fov: 48 }}>
        <color attach="background" args={["#aebbc0"]} />
        <RoomScene room={room} />
        <Environment preset="apartment" />
        <OrbitControls
          target={[0, 1, 0]}
          enablePan={false}
          minDistance={4}
          maxDistance={12}
          minPolarAngle={0.4}
          maxPolarAngle={1.8}
        />
      </Canvas>
    </div>
  );
}
export default function Home() {
  const [selectedFloor, setSelectedFloor] = useState(5);
  const [night, setNight] = useState(false);
  const [selectedApartment, setSelectedApartment] = useState("A");
  const [showFloorPlan, setShowFloorPlan] = useState(false);
  const [room, setRoom] = useState<RoomName>("Living & Kitchen");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    message: "",
  });

  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  const apartments = [
    { id: "A", type: "2 BHK", area: "1250 sq.ft", beds: 2, baths: 2 },
    { id: "B", type: "3 BHK", area: "1650 sq.ft", beds: 3, baths: 3 },
    { id: "C", type: "3 BHK", area: "1800 sq.ft", beds: 3, baths: 3 },
  ];

  const apartment = apartments.find(
    (item) => item.id === selectedApartment
  )!;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    setStatus("");

    try {
      const response = await
      fetch("https://aurelia-backend-tteo.onrender.com/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to send enquiry");
      }

      setStatus("Your enquiry has been sent successfully!");
      setForm({
        name: "",
        email: "",
        phone: "",
        date: "",
        message: "",
      });
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "Unable to send enquiry. Please try again."
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#101719] text-white">
      <nav className="absolute z-10 flex w-full items-center justify-between px-6 py-6 md:px-14">
        <div>
          <h1 className="text-2xl font-serif tracking-[5px] text-[#d7bd8b]">
            AURELIA
          </h1>
          <p className="text-[9px] tracking-[5px] text-gray-300">
            RESIDENCES
          </p>
        </div>

        <div className="hidden gap-10 text-sm md:flex">
          <a href="#residences" className="hover:text-[#d7bd8b]">
            Residences
          </a>
          <a href="#tour" className="hover:text-[#d7bd8b]">
            360° Tour
          </a>
          <a href="#contact" className="hover:text-[#d7bd8b]">
            Contact
          </a>
        </div>

        <a
          href="#contact"
          className="border border-[#d7bd8b] px-5 py-3 text-xs tracking-widest hover:bg-[#d7bd8b] hover:text-black"
        >
          BOOK A VISIT
        </a>
      </nav>

      {/* 3D HERO */}
      <section className="relative min-h-screen overflow-hidden">
        <div className="absolute inset-0">
          <Canvas camera={{ position: [9, 7, 12], fov: 40 }}>
            <color attach="background" args={[night ? "#080d16" : "#9caeb3"]} />
            <ambientLight intensity={night ? 0.35 : 1.5} />
            <directionalLight
              position={[8, 12, 8]}
              intensity={night ? 2 : 3}
            />
            <Building
              selectedFloor={selectedFloor}
              setSelectedFloor={setSelectedFloor}
            />
            <Environment preset="city" />
            <OrbitControls
              enablePan={false}
              minDistance={8}
              maxDistance={22}
              maxPolarAngle={Math.PI / 2}
            />
          </Canvas>
        </div>

        <div className="pointer-events-none absolute bottom-16 left-7 z-[1] max-w-xl md:bottom-24 md:left-16">
          <p className="mb-5 text-xs tracking-[5px] text-[#e3c995]">
            AN ADDRESS ABOVE THE ORDINARY
          </p>
          <h2 className="font-serif text-5xl leading-tight md:text-7xl">
            Live Beyond
            <br />
            <span className="italic text-[#d7bd8b]">Expectations.</span>
          </h2>
          <p className="mt-6 max-w-sm text-sm leading-7 text-gray-200">
            Discover thoughtfully designed luxury residences,
            where architecture meets extraordinary living.
          </p>
          <a
            href="#residences"
            className="pointer-events-auto mt-8 inline-block border border-[#d7bd8b] px-8 py-4 text-xs tracking-widest hover:bg-[#d7bd8b] hover:text-black"
          >
            EXPLORE RESIDENCES →
          </a>
        </div>

        <div className="absolute bottom-8 right-6 z-[2] flex gap-2 md:right-12">
          <button
            onClick={() => setNight(false)}
            className={`border px-4 py-2 text-xs ${
              !night
                ? "border-[#d7bd8b] text-[#d7bd8b]"
                : "border-white/30"
            }`}
          >
            DAY
          </button>
          <button
            onClick={() => setNight(true)}
            className={`border px-4 py-2 text-xs ${
              night
                ? "border-[#d7bd8b] text-[#d7bd8b]"
                : "border-white/30"
            }`}
          >
            NIGHT
          </button>
        </div>
      </section>

      {/* FLOOR AND APARTMENT SELECTION */}
      <section
        id="residences"
        className="bg-[#f1eee7] px-6 py-20 text-[#182326] md:px-16"
      >
        <p className="text-xs tracking-[4px] text-[#9c8052]">
          DISCOVER YOUR HOME
        </p>
        <h2 className="mt-4 font-serif text-4xl">Explore Your Floor</h2>
        <p className="mt-3 text-sm text-gray-600">
          Select a floor to highlight it on the interactive building.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {Array.from({ length: 12 }, (_, i) => (
            <button
              key={i}
              onClick={() => {
                setSelectedFloor(i + 1);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`border px-5 py-3 text-sm ${
                selectedFloor === i + 1
                  ? "border-[#a48755] bg-[#a48755] text-white"
                  : "border-gray-400 hover:border-[#a48755]"
              }`}
            >
              {String(i + 1).padStart(2, "0")}
            </button>
          ))}
        </div>

        <div className="mt-10 border-t border-gray-300 pt-8">
          <p className="text-xs tracking-widest text-[#9c8052]">
            SELECTED LEVEL
          </p>
          <h3 className="mt-2 font-serif text-3xl">
            Floor {selectedFloor}
          </h3>
          <p className="mt-3 text-sm text-gray-600">
            Luxury residences with spacious layouts and elegant finishes.
          </p>
          <button
            onClick={() =>
              document.getElementById("apartments")?.scrollIntoView({
                behavior: "smooth",
              })
            }
            className="mt-6 bg-[#182326] px-7 py-4 text-xs tracking-widest text-white hover:bg-[#9c8052]"
          >
            VIEW APARTMENTS →
          </button>
        </div>

        <div
          id="apartments"
          className="mt-16 border-t border-gray-300 pt-10"
        >
          <p className="text-xs tracking-widest text-[#9c8052]">
            AVAILABLE RESIDENCES
          </p>
          <h2 className="mt-3 font-serif text-3xl">
            Apartments on Floor {selectedFloor}
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {apartments.map((apt) => (
              <div
                key={apt.id}
                onClick={() => {
                  setSelectedApartment(apt.id);
                  setShowFloorPlan(false);
                }}
                className={`cursor-pointer border p-6 transition ${
                  selectedApartment === apt.id
                    ? "border-[#9c8052] bg-white shadow-lg"
                    : "border-gray-300 hover:border-[#9c8052]"
                }`}
              >
                <p className="text-xs tracking-widest text-[#9c8052]">
                  APARTMENT {selectedFloor}{apt.id}
                </p>
                <h3 className="mt-3 font-serif text-2xl">{apt.type}</h3>
                <p className="mt-3 text-sm text-gray-600">{apt.area}</p>
                <p className="mt-2 text-sm text-gray-600">
                  {apt.beds} Bedrooms · {apt.baths} Bathrooms
                </p>
                <p className="mt-4 text-xs text-green-700">Available</p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedApartment(apt.id);
                    setShowFloorPlan(true);
                  }}
                  className="mt-5 bg-[#182326] px-5 py-3 text-xs tracking-widest text-white hover:bg-[#9c8052]"
                >
                  VIEW FLOOR PLAN →
                </button>
              </div>
            ))}
          </div>

          {showFloorPlan && (
            <div className="mt-12 border border-gray-300 bg-white p-6 md:p-10">
              <p className="text-xs tracking-widest text-[#9c8052]">
                APARTMENT {selectedFloor}{selectedApartment}
              </p>
              <h3 className="mt-3 font-serif text-3xl">
                Apartment Floor Plan
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                {apartment.type} · {apartment.area}
              </p>
              <div className="mx-auto mt-8 grid max-w-xl grid-cols-2 gap-2 text-center text-sm">
                <div className="flex min-h-32 items-center justify-center border-2 border-[#182326] bg-[#eee8dc]">
                  Living Room
                </div>
                <div className="flex min-h-32 items-center justify-center border-2 border-[#182326] bg-[#e5e9df]">
                  Master Bedroom
                </div>
                <div className="flex min-h-28 items-center justify-center border-2 border-[#182326] bg-[#e5e9df]">
                  Bedroom 2
                </div>
                <div className="flex min-h-28 items-center justify-center border-2 border-[#182326] bg-[#eee8dc]">
                  Kitchen
                </div>
                <div className="col-span-2 flex min-h-16 items-center justify-center border-2 border-[#182326] bg-[#dce5e8]">
                  Balcony
                </div>
              </div>
              <button
                onClick={() => setShowFloorPlan(false)}
                className="mt-8 bg-[#182326] px-6 py-3 text-xs tracking-widest text-white"
              >
                CLOSE FLOOR PLAN
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 360 ROOM TOUR */}
      <section
        id="tour"
        className="bg-[#182326] px-6 py-20 md:px-16"
      >
        <div className="text-center">
          <p className="text-xs tracking-[4px] text-[#d7bd8b]">
            EXPLORE EVERY DETAIL
          </p>
          <h2 className="mt-4 font-serif text-4xl">
            360° Room Experience
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-300">
            Step inside your future home. Drag the view to explore the room from different angles.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-5xl">
          <div className="mb-5 flex flex-wrap justify-center gap-3">
            {(
              [
                "Living & Kitchen",
                "Bedroom",
                "Bathroom",
                "Balcony",
              ] as RoomName[]
            ).map((item) => (
              <button
                key={item}
                onClick={() => setRoom(item)}
                className={`border px-7 py-3 text-xs tracking-widest ${
                  room === item
                    ? "border-[#d7bd8b] bg-[#d7bd8b] text-[#182326]"
                    : "border-white/40 text-white hover:border-[#d7bd8b]"
                }`}
              >
                {item.toUpperCase()}
              </button>
            ))}
          </div>

          <RoomTour room={room} />

          <p className="mt-4 text-center text-xs tracking-widest text-gray-300">
            DRAG TO ROTATE · SCROLL TO ZOOM
          </p>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section
        id="experience"
        className="bg-[#101719] px-6 py-20 text-center md:px-16"
      >
        <p className="text-xs tracking-[4px] text-[#d7bd8b]">
          THE AURELIA EXPERIENCE
        </p>
        <h2 className="mt-4 font-serif text-4xl">
          Designed Around You
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-300">
          Explore beautifully planned living spaces and discover a new standard of comfort.
        </p>
      </section>

      {/* CONTACT FORM */}
      <section
        id="contact"
        className="bg-[#f1eee7] px-6 py-20 text-[#182326] md:px-16"
      >
        <div className="mx-auto max-w-3xl">
          <p className="text-xs tracking-[4px] text-[#9c8052]">
            YOUR NEW BEGINNING
          </p>
          <h2 className="mt-4 font-serif text-4xl">
            Book a Private Viewing
          </h2>
          <p className="mt-4 text-sm text-gray-600">
            Get in touch with our residence team.
          </p>

          <form onSubmit={handleSubmit} className="mt-10 grid gap-5">
            <input
              required
              type="text"
              placeholder="Your Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              className="border border-gray-300 bg-white p-4 outline-none focus:border-[#9c8052]"
            />

            <input
              required
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              className="border border-gray-300 bg-white p-4 outline-none focus:border-[#9c8052]"
            />

            <input
              required
              type="tel"
              placeholder="Phone Number"
              value={form.phone}
              onChange={(e) =>
                setForm({ ...form, phone: e.target.value })
              }
              className="border border-gray-300 bg-white p-4 outline-none focus:border-[#9c8052]"
            />

            <label className="text-sm text-gray-600">
              Preferred Viewing Date
            </label>

            <input
              type="date"
              value={form.date}
              onChange={(e) =>
                setForm({ ...form, date: e.target.value })
              }
              className="border border-gray-300 bg-white p-4 outline-none"
            />

            <textarea
              required
              placeholder="Your Message"
              rows={5}
              value={form.message}
              onChange={(e) =>
                setForm({ ...form, message: e.target.value })
              }
              className="border border-gray-300 bg-white p-4 outline-none focus:border-[#9c8052]"
            />

            <button
              type="submit"
              disabled={sending}
              className="bg-[#182326] px-8 py-4 text-xs tracking-widest text-white hover:bg-[#9c8052] disabled:opacity-50"
            >
              {sending ? "SENDING..." : "SEND ENQUIRY"}
            </button>

            {status && (
              <p className="mt-3 text-sm" role="status">
                {status}
              </p>
            )}
          </form>
        </div>
      </section>
    </main>
  );
} 