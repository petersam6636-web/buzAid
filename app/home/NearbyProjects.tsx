"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import type { SupabaseClient } from "@supabase/supabase-js";
import {
  ArrowRight,
  LocateFixed,
  MapPin,
  Search,
  Sparkles,
  Store,
  UsersRound,
  X,
} from "lucide-react";
import type { Database, Project, Service, ServiceQueue, ServiceSub } from "@/types";
import type { Json } from "@/types";

type NearbyService = {
  id: string;
  name: string;
  price: number | null;
  peopleInQueue: number;
  peopleServed: number;
  subServices: Array<Pick<ServiceSub, "id" | "name" | "price">>;
};

type NearbyProject = {
  id: string;
  name: string;
  logo: string | null;
  category: string;
  description: string | null;
  location: string;
  createdAt: string | null;
  distanceMeters: number | null;
  peopleInQueue: number;
  peopleServed: number;
  peopleSaved: number;
  services: NearbyService[];
};

type Coordinates = {
  latitude: number;
  longitude: number;
};

type NearbyProjectsProps = {
  supabase: SupabaseClient<Database>;
};

const MAX_PROJECTS = 30;
const SEARCH_RADIUS_METERS = 50_000;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function stringValue(value: unknown): string | null {
  return typeof value === "string" ? value : null;
}

function numberValue(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function parseServices(value: unknown): NearbyService[] {
  if (!Array.isArray(value)) return [];

  return value.flatMap((item): NearbyService[] => {
    if (!isRecord(item)) return [];
    const id = stringValue(item.id);
    const name = stringValue(item.service_name);
    if (!id || !name) return [];

    const rawSubServices = Array.isArray(item.service_sub)
      ? item.service_sub
      : [];
    const subServices = rawSubServices.flatMap((sub): NearbyService["subServices"] => {
      if (!isRecord(sub)) return [];
      const subId = stringValue(sub.id);
      const subName = stringValue(sub.name);
      if (!subId || !subName) return [];
      return [{ id: subId, name: subName, price: numberValue(sub.price) }];
    });

    return [
      {
        id,
        name,
        price: numberValue(item.price),
        peopleInQueue: numberValue(item.people_in_queue) ?? 0,
        peopleServed: numberValue(item.people_served) ?? 0,
        subServices,
      },
    ];
  });
}

function parseNearbyProjects(value: Json): NearbyProject[] {
  if (!Array.isArray(value)) return [];

  return value.flatMap((item): NearbyProject[] => {
    if (!isRecord(item)) return [];
    const id = stringValue(item.id);
    const name = stringValue(item.business_name);
    if (!id || !name) return [];

    const distanceMeters = numberValue(item.distance_meters);
    return [
      {
        id,
        name,
        logo: stringValue(item.business_logo),
        category: stringValue(item.category) ?? "Local business",
        description: stringValue(item.description),
        location:
          [
            stringValue(item.village),
            stringValue(item.town),
            stringValue(item.city),
            stringValue(item.country),
          ]
            .filter((part): part is string => Boolean(part))
            .join(", ") || "Location available on request",
        createdAt: stringValue(item.created_at),
        distanceMeters,
        peopleInQueue: numberValue(item.people_in_queue) ?? 0,
        peopleServed: numberValue(item.people_served) ?? 0,
        peopleSaved: numberValue(item.people_saved) ?? 0,
        services: parseServices(item.services),
      },
    ];
  });
}

function publicImageUrl(
  supabase: SupabaseClient<Database>,
  imagePath: string | null,
): string | null {
  if (!imagePath) return null;
  if (/^https?:\/\//i.test(imagePath)) return imagePath;
  return supabase.storage.from("attachments").getPublicUrl(imagePath).data
    .publicUrl;
}

function formatPrice(price: number | null): string {
  if (price === null) return "Ask for price";
  return new Intl.NumberFormat("en-GH", {
    style: "currency",
    currency: "GHS",
    maximumFractionDigits: 2,
  }).format(price);
}

function formatDistance(distanceMeters: number | null): string | null {
  if (distanceMeters === null) return null;
  if (distanceMeters < 1000) return `${Math.round(distanceMeters)} m away`;
  return `${(distanceMeters / 1000).toFixed(1)} km away`;
}

function makeProject(
  project: Pick<
    Project,
    | "id"
    | "business_name"
    | "business_logo"
    | "category"
    | "description"
    | "country"
    | "city"
    | "town"
    | "village"
    | "created_at"
  >,
  supabase: SupabaseClient<Database>,
  services: NearbyService[],
  stats: { peopleInQueue: number; peopleServed: number },
): NearbyProject {
  return {
    id: project.id,
    name: project.business_name,
    logo: publicImageUrl(supabase, project.business_logo),
    category: project.category || "Local business",
    description: project.description,
    location:
      [project.village, project.town, project.city, project.country]
        .filter(Boolean)
        .join(", ") || "Location available on request",
    createdAt: project.created_at,
    distanceMeters: null,
    peopleInQueue: stats.peopleInQueue,
    peopleServed: stats.peopleServed,
    peopleSaved: 0,
    services,
  };
}

function ProjectCard({ project }: { project: NearbyProject }) {
  const distance = formatDistance(project.distanceMeters);
  const previewServices = project.services.slice(0, 3);

  return (
    <article className="flex h-full w-[min(82vw,320px)] shrink-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-blue-300 dark:border-slate-700 dark:bg-[#111C2E] dark:hover:border-blue-500/60 sm:w-[320px]">
      <div className="flex items-start gap-3 p-4">
        {project.logo ? (
          <Image
            src={project.logo}
            alt=""
            width={52}
            height={52}
            unoptimized
            className="h-13 w-13 shrink-0 rounded-xl border border-slate-100 bg-slate-50 object-cover dark:border-slate-700 dark:bg-slate-800"
          />
        ) : (
          <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
            <Store size={23} aria-hidden="true" />
          </span>
        )}
        <div className="min-w-0 flex-1">
          <p className="truncate text-base font-bold text-slate-900 dark:text-white">
            {project.name}
          </p>
          <p className="mt-1 truncate text-xs font-medium text-blue-700 dark:text-blue-300">
            {project.category}
          </p>
          <p className="mt-1 flex items-center gap-1 truncate text-xs text-slate-500 dark:text-slate-400">
            <MapPin size={13} aria-hidden="true" />
            {distance ?? project.location}
          </p>
        </div>
      </div>

      <div className="mx-4 h-px bg-slate-100 dark:bg-slate-800" />
      <div className="flex flex-1 flex-col p-4 pt-3">
        <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <UsersRound size={14} className="text-blue-600 dark:text-blue-400" />
            {project.peopleInQueue} in queue
          </span>
          <span>{project.peopleServed} served</span>
        </div>

        {previewServices.length > 0 ? (
          <ul className="mt-4 space-y-2">
            {previewServices.map((service) => (
              <li
                key={service.id}
                className="flex items-center justify-between gap-3 text-xs"
              >
                <span className="truncate font-medium text-slate-700 dark:text-slate-200">
                  {service.name}
                </span>
                <span className="shrink-0 text-slate-500 dark:text-slate-400">
                  {formatPrice(service.price)}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
            Contact this business to ask about available services.
          </p>
        )}

        {previewServices.some((service) => service.subServices.length > 0) && (
          <p className="mt-3 truncate text-[11px] text-slate-500 dark:text-slate-400">
            Options:{" "}
            {previewServices
              .flatMap((service) => service.subServices)
              .slice(0, 3)
              .map((service) => service.name)
              .join(" · ")}
          </p>
        )}
      </div>
    </article>
  );
}

function ProjectShelf({
  title,
  subtitle,
  projects,
  icon,
}: {
  title: string;
  subtitle: string;
  projects: NearbyProject[];
  icon: "sparkles" | "store";
}) {
  if (projects.length === 0) return null;
  const Icon = icon === "sparkles" ? Sparkles : Store;

  return (
    <section aria-label={title} className="mt-8">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
            <Icon size={19} className="text-blue-600 dark:text-blue-400" />
            {title}
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
            {subtitle}
          </p>
        </div>
        <span className="shrink-0 text-xs font-medium text-slate-500 dark:text-slate-400">
          {projects.length} {projects.length === 1 ? "place" : "places"}
        </span>
      </div>
      <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-4">
        {projects.map((project) => (
          <div key={project.id} className="snap-start">
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default function NearbyProjects({ supabase }: NearbyProjectsProps) {
  const [projects, setProjects] = useState<NearbyProject[]>([]);
  const [coordinates, setCoordinates] = useState<Coordinates | null>(null);
  const [isLocationDialogOpen, setLocationDialogOpen] = useState(true);
  const [isLoading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [locationMessage, setLocationMessage] = useState("");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const loadNearbyProjects = async (location: Coordinates) => {
    setLoading(true);
    setErrorMessage("");
    try {
      const { data, error } = await supabase.rpc("get_nearby_projects", {
        p_latitude: location.latitude,
        p_longitude: location.longitude,
        p_radius_meters: SEARCH_RADIUS_METERS,
        p_limit: MAX_PROJECTS,
      });
      if (error) throw error;

      setProjects(parseNearbyProjects(data));
    } catch (error) {
      console.error("Nearby projects request failed:", error);
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Nearby businesses could not be loaded.",
      );
    } finally {
      setLoading(false);
    }
  };

  const loadAllProjects = async () => {
    setLoading(true);
    setErrorMessage("");
    try {
      const { data: projectRows, error: projectError } = await supabase
        .from("project")
        .select(
          "id, business_name, business_logo, category, description, country, city, town, village, created_at",
        )
        .order("created_at", { ascending: false })
        .limit(MAX_PROJECTS);
      if (projectError) throw projectError;

      if (!projectRows?.length) {
        setProjects([]);
        return;
      }

      const projectIds = projectRows.map((project) => project.id);
      const { data: serviceRows, error: serviceError } = await supabase
        .from("services")
        .select("id, project_id, service_name, price")
        .in("project_id", projectIds);
      if (serviceError) throw serviceError;

      const services = serviceRows ?? [];
      const serviceIds = services.map((service) => service.id);
      const [queueResult, subServiceResult] = await Promise.all([
        supabase
          .from("service_queues")
          .select("project_id, service_id, served, cancelled")
          .in("project_id", projectIds)
          .limit(5000),
        serviceIds.length
          ? supabase
              .from("service_sub")
              .select("id, service_id, name, price")
              .in("service_id", serviceIds)
              .limit(500),
          : Promise.resolve({ data: [], error: null }),
      ]);

      if (queueResult.error) throw queueResult.error;
      if (subServiceResult.error) throw subServiceResult.error;

      const subServiceMap = new Map<string, NearbyService["subServices"]>();
      (subServiceResult.data ?? []).forEach((sub) => {
        const existing = subServiceMap.get(sub.service_id) ?? [];
        existing.push({ id: sub.id, name: sub.name, price: sub.price });
        subServiceMap.set(sub.service_id, existing);
      });

      const serviceStats = new Map<
        string,
        { peopleInQueue: number; peopleServed: number }
      >();
      const projectStats = new Map<
        string,
        { peopleInQueue: number; peopleServed: number }
      >();
      (queueResult.data ?? []).forEach((queue) => {
        const serviceCount = serviceStats.get(queue.service_id) ?? {
          peopleInQueue: 0,
          peopleServed: 0,
        };
        const projectCount = projectStats.get(queue.project_id) ?? {
          peopleInQueue: 0,
          peopleServed: 0,
        };
        if (queue.served) {
          serviceCount.peopleServed += 1;
          projectCount.peopleServed += 1;
        } else if (!queue.cancelled) {
          serviceCount.peopleInQueue += 1;
          projectCount.peopleInQueue += 1;
        }
        serviceStats.set(queue.service_id, serviceCount);
        projectStats.set(queue.project_id, projectCount);
      });

      const servicesByProject = new Map<string, NearbyService[]>();
      services.forEach((service) => {
        const existing = servicesByProject.get(service.project_id) ?? [];
        const stats = serviceStats.get(service.id);
        existing.push({
          id: service.id,
          name: service.service_name,
          price: service.price,
          peopleInQueue: stats?.peopleInQueue ?? 0,
          peopleServed: stats?.peopleServed ?? 0,
          subServices: subServiceMap.get(service.id) ?? [],
        });
        servicesByProject.set(service.project_id, existing);
      });

      setProjects(
        projectRows.map((project) =>
          makeProject(
            project,
            supabase,
            servicesByProject.get(project.id) ?? [],
            projectStats.get(project.id) ?? {
              peopleInQueue: 0,
              peopleServed: 0,
            },
          ),
        ),
      );
    } catch (error) {
      console.error("Business discovery fallback failed:", error);
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Businesses could not be loaded.",
      );
    } finally {
      setLoading(false);
    }
  };

  const useCurrentLocation = () => {
    setLocationDialogOpen(false);
    setLocationMessage("");

    if (!navigator.geolocation) {
      setLocationMessage(
        "Location is unavailable in this browser. Showing all businesses instead.",
      );
      void loadAllProjects();
      return;
    }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const currentLocation = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };
        setCoordinates(currentLocation);
        void loadNearbyProjects(currentLocation);
      },
      () => {
        setLocationMessage(
          "Your location was not shared. Showing all businesses instead.",
        );
        void loadAllProjects();
      },
      { enableHighAccuracy: false, maximumAge: 300_000, timeout: 12_000 },
    );
  };

  const skipLocation = () => {
    setLocationDialogOpen(false);
    setLocationMessage("Showing businesses without using your location.");
    void loadAllProjects();
  };

  const categories = useMemo(
    () => [
      "All",
      ...Array.from(new Set(projects.map((project) => project.category))).sort(
        (a, b) => a.localeCompare(b),
      ),
    ],
    [projects],
  );

  const filteredProjects = useMemo(() => {
    const term = search.trim().toLocaleLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      const searchable = [
        project.name,
        project.category,
        project.location,
        ...project.services.flatMap((service) => [
          service.name,
          ...service.subServices.map((subService) => subService.name),
        ]),
      ]
        .join(" ")
        .toLocaleLowerCase();
      return matchesCategory && (!term || searchable.includes(term));
    });
  }, [projects, search, selectedCategory]);

  const nearest = useMemo(
    () =>
      [...filteredProjects]
        .sort((a, b) => {
          if (a.distanceMeters === null) return 1;
          if (b.distanceMeters === null) return -1;
          return a.distanceMeters - b.distanceMeters;
        })
        .slice(0, 12),
    [filteredProjects],
  );
  const popular = useMemo(
    () =>
      [...filteredProjects]
        .sort(
          (a, b) =>
            b.peopleServed + b.peopleInQueue -
            (a.peopleServed + a.peopleInQueue),
        )
        .slice(0, 12),
    [filteredProjects],
  );
  const newBusinesses = useMemo(
    () =>
      [...filteredProjects]
        .sort((a, b) =>
          (b.createdAt ?? "").localeCompare(a.createdAt ?? ""),
        )
        .slice(0, 12),
    [filteredProjects],
  );
  const suggestions = nearest.length > 5 ? nearest.slice(5, 12) : nearest;

  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-12 pt-5 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 dark:border-slate-800 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">
            Discover places
          </p>
          <h2 className="mt-1 text-2xl font-black tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Find services near you
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Explore businesses, services, and queue activity around Buzaid.
          </p>
        </div>
        {coordinates && (
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-800 dark:bg-blue-500/10 dark:text-blue-200">
            <LocateFixed size={14} />
            Location enabled · within 50 km
          </span>
        )}
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <label className="relative block flex-1">
          <Search
            size={18}
            aria-hidden="true"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search businesses, services, or places"
            aria-label="Search nearby businesses"
            className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-[#111C2E] dark:text-white"
          />
        </label>
        {coordinates && (
          <button
            type="button"
            onClick={() => void loadNearbyProjects(coordinates)}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-blue-300 dark:border-slate-700 dark:bg-[#111C2E] dark:text-slate-200"
          >
            <LocateFixed size={16} />
            Refresh nearby
          </button>
        )}
      </div>

      {categories.length > 1 && (
        <div
          className="mt-4 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label="Filter by category"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={selectedCategory === category}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition ${
                selectedCategory === category
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 dark:border-slate-700 dark:bg-[#111C2E] dark:text-slate-300"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      {locationMessage && (
        <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
          {locationMessage}
        </p>
      )}
      {errorMessage && (
        <div
          role="alert"
          className="mt-5 flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-200 sm:flex-row sm:items-center sm:justify-between"
        >
          <span>Could not load businesses: {errorMessage}</span>
          <button
            type="button"
            onClick={() =>
              coordinates
                ? void loadNearbyProjects(coordinates)
                : void loadAllProjects()
            }
            className="inline-flex items-center gap-1 font-semibold"
          >
            Try again <ArrowRight size={15} />
          </button>
        </div>
      )}

      {isLoading ? (
        <p role="status" className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
          Finding businesses...
        </p>
      ) : filteredProjects.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 px-5 py-12 text-center dark:border-slate-700">
          <Store className="mx-auto text-slate-400" size={28} aria-hidden="true" />
          <p className="mt-3 font-semibold text-slate-800 dark:text-white">
            {projects.length ? "No matching businesses" : "No businesses to show yet"}
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {projects.length
              ? "Try another search or category."
              : "Businesses will appear here when they are available."}
          </p>
        </div>
      ) : (
        <>
          <ProjectShelf
            title={coordinates ? "Recommended near you" : "Recommended"}
            subtitle={
              coordinates
                ? "Closest businesses first"
                : "A selection of businesses to get you started"
            }
            projects={nearest}
            icon="sparkles"
          />
          <ProjectShelf
            title="Suggestions"
            subtitle="Explore more businesses and services"
            projects={suggestions}
            icon="store"
          />
          <ProjectShelf
            title="Popular"
            subtitle="Places with the most queue activity and completed visits"
            projects={popular}
            icon="sparkles"
          />
          <ProjectShelf
            title="New"
            subtitle="Recently added businesses"
            projects={newBusinesses}
            icon="store"
          />
        </>
      )}

      {isLocationDialogOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="nearby-location-title"
            className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-[#111C2E]"
          >
            <button
              type="button"
              onClick={skipLocation}
              aria-label="Close location prompt"
              className="absolute right-4 top-4 rounded-lg p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X size={18} />
            </button>
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
              <MapPin size={23} aria-hidden="true" />
            </span>
            <h2
              id="nearby-location-title"
              className="mt-5 text-xl font-bold text-slate-900 dark:text-white"
            >
              Find businesses close to you
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
              Share your location to see nearby businesses, ordered from closest
              to farthest. You can continue without sharing and browse all listed
              businesses instead.
            </p>
            <button
              type="button"
              onClick={useCurrentLocation}
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-bold text-white transition hover:bg-blue-700"
            >
              <LocateFixed size={17} />
              Use my location
            </button>
            <button
              type="button"
              onClick={skipLocation}
              className="mt-2 min-h-11 w-full rounded-xl px-4 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Not now — show all businesses
            </button>
          </section>
        </div>
      )}
    </section>
  );
}
