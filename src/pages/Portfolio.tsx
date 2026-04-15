"use client";

/* =========================
   🔵 FRONTEND LAYER START
========================= */

import React, { useEffect, useState } from "react";

/* =========================
   🟣 BACKEND LAYER (SUPABASE CONNECTION)
========================= */
import { supabase } from "@/lib/supabase";

/* =========================
   🟣 BACKEND DATA MODEL (DATABASE STRUCTURE)
========================= */
type Project = {
  id: string;
  tittle: string;
  client: string;
  description: string;
  image: string;
  outcome: string;
};

/* =========================
   🔵 FRONTEND CONFIG (UI FILTERS)
========================= */
const filters = ["All"];

/* =========================
   🔵 FRONTEND COMPONENT START
========================= */
const PortfolioPage = () => {

  /* =========================
     🔵 FRONTEND STATE MANAGEMENT
  ========================= */
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  /* =========================
     🔵 FRONTEND LIFECYCLE → CALL BACKEND
  ========================= */
  useEffect(() => {
    fetchProjects();
  }, []);

  /* =========================
     🟣 BACKEND FUNCTION (API CALL TO SUPABASE)
  ========================= */
  const fetchProjects = async () => {
    console.log("🚀 Fetching data from Supabase...");

    const { data, error } = await supabase
      .from("portfolio_projects")
      .select("*");

    console.log("✅ DATA:", data);
    console.log("❌ ERROR:", error);

    if (error) {
      console.error("Supabase Error:", error);
    } else {
      setProjects(data || []);
    }

    setLoading(false);
  };

  /* =========================
     🔵 FRONTEND RENDERING UI
  ========================= */
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-10 px-4">
      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-lg p-6 md:p-10">

        {/* 🔵 FRONTEND HEADER */}
        <div className="text-center mb-8">
          <span className="text-xs bg-gray-200 px-3 py-1 rounded-full">
            Featured by
          </span>
          <h1 className="text-3xl md:text-4xl font-semibold mt-3">
            Our Work & Case Studies
          </h1>
        </div>

        {/* 🔵 FRONTEND STATIC UI */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {[1, 2].map((_, i) => (
            <div key={i} className="relative rounded-xl overflow-hidden shadow-md">
              <img
                src="/images/work1.jpg"
                alt="work"
                className="w-full h-56 object-cover"
              />

              <div className="absolute inset-0 bg-white/70 backdrop-blur-sm p-4 flex flex-col justify-between">
                <div>
                  <span className="text-2xl">“</span>
                  <p className="text-sm mt-2 text-gray-700">
                    When projects clearly align with customer needs, it leads to growth.
                  </p>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="font-semibold">40% growth</span>
                  <span>{i === 0 ? "17%" : "18%"}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 🔵 FRONTEND FILTER BUTTONS */}
        <div className="flex gap-3 mb-6 flex-wrap">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className="px-4 py-1.5 rounded-lg text-sm bg-black text-white"
            >
              {filter}
            </button>
          ))}
        </div>

        {/* 🔵 FRONTEND + 🟣 BACKEND DATA RENDER */}
        {loading ? (
          <p className="text-center">Loading...</p>
        ) : projects.length === 0 ? (
          <p className="text-center text-gray-500">
            No projects found. Add data in Supabase.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-xl shadow-md overflow-hidden"
              >
                <img
                  src={project.image || "/images/work1.jpg"} // fallback image
                  alt={project.tittle}
                  className="w-full h-36 object-cover"
                />

                <div className="p-4">
                  <h3 className="font-semibold text-sm">
                    {project.tittle}
                  </h3>

                  <p className="text-xs text-gray-500">
                    {project.client}
                  </p>

                  <p className="text-xs text-green-600 mt-1">
                    {project.outcome}
                  </p>

                  <button
                    onClick={() =>
                      alert(`Opening case study: ${project.tittle}`)
                    }
                    className="flex justify-between items-center mt-4 text-sm w-full text-left"
                  >
                    <span className="text-gray-600">
                      View Case Study
                    </span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PortfolioPage;

/* =========================
   🔵 FRONTEND LAYER END
========================= */