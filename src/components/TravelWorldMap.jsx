import { useMemo, useState } from 'react';
import { geoMercator, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import worldAtlas from 'world-atlas/countries-110m.json';
import { ArrowRight, Camera, Compass, MapPin } from 'lucide-react';
import {
  HUB_LOCATION,
  TRAVEL_COUNTRIES,
  TRAVEL_REGIONS,
} from '../data/portfolioData';
import MediaCard from './MediaCard';

const MAP_WIDTH = 820;
const MAP_HEIGHT = 480;

/**
 * Compute label offsets so neighboring markers (e.g., Bangladesh & Nepal,
 * Maldives & Sri Lanka) never collide visually on the regional map.
 */
const LABEL_OFFSETS = {
  nepal: { dx: -12, dy: -6, anchor: 'end' },
  maldives: { dx: -12, dy: 5, anchor: 'end' },
  'sri-lanka': { dx: 12, dy: -5, anchor: 'start' },
  malaysia: { dx: 12, dy: -8, anchor: 'start' },
  indonesia: { dx: 12, dy: 5, anchor: 'start' },
};

/**
 * Builds a clean quadratic curved SVG arc between two [x, y] projected points.
 */
function buildRouteArc(start, end) {
  if (!start || !end) return '';
  const [x1, y1] = start;
  const [x2, y2] = end;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy) || 1;
  // Gentle upward arc proportional to route span
  const curvature = Math.min(58, dist * 0.22);
  const cx = mx - (dy / dist) * curvature * 0.25;
  const cy = my - curvature;
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

/**
 * Section 3: Interactive Regional Travel World Map (#world-map)
 * Deep Midnight Navy (#0F1C2E) band using d3-geo + topojson-client + world-atlas.
 */
export default function TravelWorldMap({ onExploreCountryGallery }) {
  const [activeRegion, setActiveRegion] = useState('all');
  const [selectedCountryId, setSelectedCountryId] = useState(
    TRAVEL_COUNTRIES[0].id
  );

  const visibleCountries = useMemo(() => {
    if (activeRegion === 'all') return TRAVEL_COUNTRIES;
    return TRAVEL_COUNTRIES.filter((c) => c.regionId === activeRegion);
  }, [activeRegion]);

  const activeCountry =
    visibleCountries.find((c) => c.id === selectedCountryId) ||
    visibleCountries[0] ||
    TRAVEL_COUNTRIES[0];

  const handleRegionChange = (regionId) => {
    setActiveRegion(regionId);
    const matching =
      regionId === 'all'
        ? TRAVEL_COUNTRIES
        : TRAVEL_COUNTRIES.filter((c) => c.regionId === regionId);
    if (matching.length > 0 && !matching.some((c) => c.id === selectedCountryId)) {
      setSelectedCountryId(matching[0].id);
    }
  };

  // Precompute projected country paths, pins, and curved route arcs
  const { countryGeometries, hubPoint, countryPins } = useMemo(() => {
    const geoJson = feature(worldAtlas, worldAtlas.objects.countries);

    const projection = geoMercator()
      .center([95.5, 10.5])
      .scale(485)
      .translate([MAP_WIDTH / 2, MAP_HEIGHT / 2]);

    const pathGenerator = geoPath(projection);

    const visitedByIso = new Map(
      TRAVEL_COUNTRIES.map((country) => [country.isoNumeric, country])
    );

    const geometries = geoJson.features
      .map((geoFeature) => {
        const d = pathGenerator(geoFeature);
        if (!d) return null;
        return {
          id: geoFeature.id,
          name: geoFeature.properties?.name || '',
          d,
          visitedCountry: visitedByIso.get(String(geoFeature.id)) || null,
          isHub: String(geoFeature.id) === HUB_LOCATION.isoNumeric,
        };
      })
      .filter(Boolean);

    const projectedHub = projection(HUB_LOCATION.coordinates);

    const pins = TRAVEL_COUNTRIES.map((country) => {
      const point = projection(country.coordinates);
      return {
        ...country,
        point,
        arcPath: buildRouteArc(projectedHub, point),
      };
    });

    return {
      countryGeometries: geometries,
      hubPoint: projectedHub,
      countryPins: pins,
    };
  }, []);

  const visiblePinIds = new Set(visibleCountries.map((c) => c.id));
  const mediaCount = activeCountry.media?.length || 0;
  const hasVideos = activeCountry.media?.some((m) => m.type === 'video');

  return (
    <section
      id="world-map"
      aria-labelledby="world-map-heading"
      className="bg-[#0F1C2E] py-16 text-[#F8FAFC] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span
              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide text-[#93C5FD]"
              style={{
                backgroundColor: 'rgba(37, 99, 235, 0.15)',
                borderColor: 'rgba(59, 130, 246, 0.35)',
              }}
            >
              <Compass className="h-3.5 w-3.5 text-[#60A5FA]" />
              <span>International Footprint · Interactive Map</span>
            </span>

            <h2
              id="world-map-heading"
              className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-[#F8FAFC] sm:text-4xl"
            >
              5 Countries Explored Across South &amp; Southeast Asia
            </h2>
          </div>

          {/* Region Filter Pill Bar */}
          <div
            role="group"
            aria-label="Filter destinations by region"
            className="inline-flex self-start rounded-2xl border border-white/10 bg-[#16263E] p-1.5 lg:self-auto"
          >
            {TRAVEL_REGIONS.map((region) => {
              const isSelected = activeRegion === region.id;
              return (
                <button
                  key={region.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleRegionChange(region.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#60A5FA] sm:text-sm ${
                    isSelected
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#94A3B8] hover:bg-white/5 hover:text-[#F8FAFC]'
                  }`}
                >
                  {region.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 12-Column Bento Split */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Bento Card (8 cols): Interactive SVG Map */}
          <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#16263E] lg:col-span-8">
            {/* Map Top Legend Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5 text-xs text-[#94A3B8]">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24] ring-2 ring-white/80" />
                  <span className="font-medium text-[#F8FAFC]">
                    Business Hub (Munshiganj, BD)
                  </span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB] ring-2 ring-[#93C5FD]/60" />
                  <span>Visited Destination</span>
                </span>
              </div>
              <span className="text-[11px] text-[#64748B]">
                Click any destination pin or country to inspect
              </span>
            </div>

            {/* Projected Regional SVG Canvas */}
            <div className="relative bg-[#0B1524]">
              <svg
                viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
                role="img"
                aria-label="Interactive map of Bangladesh Business Hub and 5 visited countries in South and Southeast Asia"
                className="block h-auto w-full select-none"
              >
                <defs>
                  <radialGradient id="oceanGlow" cx="45%" cy="55%" r="65%">
                    <stop offset="0%" stopColor="#132642" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#09121F" stopOpacity="1" />
                  </radialGradient>
                </defs>

                {/* Ocean Canvas */}
                <rect width={MAP_WIDTH} height={MAP_HEIGHT} fill="url(#oceanGlow)" />

                {/* Subtle Architectural Latitude / Longitude Grid Lines */}
                <g stroke="#1E3352" strokeOpacity="0.4" strokeWidth="0.75">
                  {[96, 192, 288, 384].map((y) => (
                    <line key={`lat-${y}`} x1="0" y1={y} x2={MAP_WIDTH} y2={y} />
                  ))}
                  {[164, 328, 492, 656].map((x) => (
                    <line key={`lon-${x}`} x1={x} y1="0" x2={x} y2={MAP_HEIGHT} />
                  ))}
                </g>

                {/* World-Atlas Country Polygons */}
                <g>
                  {countryGeometries.map((geo) => {
                    const visited = geo.visitedCountry;
                    const isVisitedVisible =
                      visited && visiblePinIds.has(visited.id);
                    const isSelected =
                      visited && visited.id === activeCountry.id;

                    let fill = '#16263E';
                    let stroke = '#243B5C';
                    let strokeWidth = 0.7;

                    if (geo.isHub) {
                      fill = '#253D61';
                      stroke = '#FBBF24';
                      strokeWidth = 1;
                    } else if (isSelected) {
                      fill = '#2563EB';
                      stroke = '#93C5FD';
                      strokeWidth = 1.25;
                    } else if (isVisitedVisible) {
                      fill = '#1D4ED8';
                      stroke = '#60A5FA';
                      strokeWidth = 0.9;
                    }

                    return (
                      <path
                        key={geo.id || geo.name}
                        d={geo.d}
                        fill={fill}
                        fillOpacity={
                          isSelected
                            ? 0.92
                            : isVisitedVisible
                              ? 0.55
                              : geo.isHub
                                ? 0.85
                                : 0.85
                        }
                        stroke={stroke}
                        strokeWidth={strokeWidth}
                        onClick={
                          visited
                            ? () => setSelectedCountryId(visited.id)
                            : undefined
                        }
                        className={
                          visited
                            ? 'cursor-pointer transition-colors duration-200 hover:fill-[#2563EB] hover:fill-opacity-80'
                            : undefined
                        }
                      >
                        <title>{geo.name}</title>
                      </path>
                    );
                  })}
                </g>

                {/* Subtle Curved Dashed Route Arcs from Bangladesh Hub */}
                <g fill="none">
                  {countryPins.map((pin) => {
                    const isVisible = visiblePinIds.has(pin.id);
                    if (!isVisible) return null;
                    const isSelected = pin.id === activeCountry.id;

                    return (
                      <path
                        key={`arc-${pin.id}`}
                        d={pin.arcPath}
                        stroke={isSelected ? '#60A5FA' : '#3B82F6'}
                        strokeOpacity={isSelected ? 0.9 : 0.3}
                        strokeWidth={isSelected ? 2 : 1.1}
                        strokeDasharray={isSelected ? '5 4' : '3 5'}
                        strokeLinecap="round"
                      />
                    );
                  })}
                </g>

                {/* Maldives Archipelago Halo (world-atlas 110m omits tiny atolls) */}
                {countryPins
                  .filter((p) => p.id === 'maldives' && visiblePinIds.has('maldives'))
                  .map((maldives) => {
                    const [mx, my] = maldives.point;
                    const isSelected = activeCountry.id === 'maldives';
                    return (
                      <g key="maldives-atoll-ring" pointerEvents="none">
                        <ellipse
                          cx={mx}
                          cy={my}
                          rx="11"
                          ry="22"
                          fill={isSelected ? '#2563EB' : '#1D4ED8'}
                          fillOpacity={isSelected ? 0.3 : 0.16}
                          stroke={isSelected ? '#93C5FD' : '#60A5FA'}
                          strokeOpacity="0.6"
                          strokeWidth="1"
                          strokeDasharray="2 2"
                        />
                      </g>
                    );
                  })}

                {/* Interactive Visited Country Markers */}
                {countryPins.map((pin) => {
                  if (!pin.point || !visiblePinIds.has(pin.id)) return null;
                  const [x, y] = pin.point;
                  const isSelected = pin.id === activeCountry.id;
                  const offset = LABEL_OFFSETS[pin.id] || {
                    dx: 10,
                    dy: 4,
                    anchor: 'start',
                  };

                  return (
                    <g
                      key={`pin-${pin.id}`}
                      transform={`translate(${x}, ${y})`}
                      onClick={() => setSelectedCountryId(pin.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedCountryId(pin.id);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${pin.name} (${pin.regionLabel})`}
                      className="cursor-pointer focus:outline-none"
                    >
                      {/* Generous invisible hit area */}
                      <circle r="18" fill="transparent" />

                      {/* Outer ring when active */}
                      {isSelected && (
                        <circle
                          r="12"
                          fill="#2563EB"
                          fillOpacity="0.25"
                          stroke="#60A5FA"
                          strokeWidth="1.25"
                        />
                      )}

                      <circle
                        r={isSelected ? 6 : 4.75}
                        fill={isSelected ? '#60A5FA' : '#2563EB'}
                        stroke="#F8FAFC"
                        strokeWidth={isSelected ? 2 : 1.5}
                      />

                      <text
                        x={offset.dx}
                        y={offset.dy}
                        textAnchor={offset.anchor}
                        className="font-display"
                        fill={isSelected ? '#F8FAFC' : '#CBD5E1'}
                        fontSize={isSelected ? '13' : '11.5'}
                        fontWeight={isSelected ? '700' : '500'}
                        paintOrder="stroke"
                        stroke="#09121F"
                        strokeWidth="3.5"
                        strokeLinejoin="round"
                      >
                        {pin.name}
                      </text>
                    </g>
                  );
                })}

                {/* Bangladesh Business Hub Marker */}
                {hubPoint && (
                  <g transform={`translate(${hubPoint[0]}, ${hubPoint[1]})`}>
                    <circle
                      r="11"
                      fill="#FBBF24"
                      fillOpacity="0.18"
                      stroke="#FBBF24"
                      strokeOpacity="0.55"
                      strokeWidth="1"
                    />
                    <circle
                      r="5.5"
                      fill="#FBBF24"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                    <g transform="translate(12, -10)">
                      <rect
                        x="0"
                        y="0"
                        width="86"
                        height="20"
                        rx="6"
                        fill="#0F1C2E"
                        fillOpacity="0.92"
                        stroke="#FBBF24"
                        strokeOpacity="0.65"
                        strokeWidth="1"
                      />
                      <text
                        x="43"
                        y="13.5"
                        textAnchor="middle"
                        fill="#FEF3C7"
                        fontSize="10.5"
                        fontWeight="600"
                        className="font-sans"
                      >
                        {HUB_LOCATION.label}
                      </text>
                    </g>
                  </g>
                )}
              </svg>
            </div>

            {/* Bottom Country Pill Bar (synced with map selection & region filter) */}
            <div className="flex flex-wrap items-center gap-2 border-t border-white/10 bg-[#16263E] px-5 py-3.5">
              {visibleCountries.map((country) => {
                const isSelected = country.id === activeCountry.id;
                return (
                  <button
                    key={country.id}
                    type="button"
                    onClick={() => setSelectedCountryId(country.id)}
                    className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#60A5FA] sm:text-sm ${
                      isSelected
                        ? 'border-[#3B82F6] bg-[#2563EB] text-white'
                        : 'border-white/10 bg-[#0F1C2E]/70 text-[#CBD5E1] hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isSelected ? 'bg-white' : 'bg-[#60A5FA]'
                      }`}
                    />
                    <span>{country.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Bento Card (4 cols): Active Country Spotlight */}
          <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#16263E] lg:col-span-4">
            <div>
              {/* Cover Photo with Region Tag & Country Name Overlay */}
              <div className="p-3 pb-0">
                <MediaCard
                  item={{
                    type: 'image',
                    src: activeCountry.coverImage,
                    title: activeCountry.name,
                    caption: activeCountry.regionLabel,
                  }}
                  theme="dark"
                  showCaption={false}
                  className="aspect-[16/10] w-full"
                >
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#0B1524]/95 via-[#0F1C2E]/60 to-transparent p-4 pt-12">
                    <span
                      className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold text-[#93C5FD]"
                      style={{
                        backgroundColor: 'rgba(37, 99, 235, 0.25)',
                        borderColor: 'rgba(59, 130, 246, 0.4)',
                      }}
                    >
                      {activeCountry.regionLabel}
                    </span>
                    <h3 className="mt-1.5 font-display text-2xl font-bold text-[#F8FAFC]">
                      {activeCountry.name}
                    </h3>
                  </div>
                </MediaCard>
              </div>

              {/* Body Details */}
              <div className="p-5 sm:p-6">
                <div className="flex items-start gap-2 text-xs font-medium text-[#93C5FD]">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#60A5FA]" />
                  <span>{activeCountry.subtitle}</span>
                </div>

                <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0F1C2E]/80 px-2.5 py-1 text-xs font-medium text-[#CBD5E1]">
                  <Camera className="h-3.5 w-3.5 text-[#60A5FA]" />
                  <span>
                    {mediaCount} {hasVideos ? 'Photos & Videos' : 'Photos'}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
                  {activeCountry.note}
                </p>
              </div>
            </div>

            {/* Bottom CTA linking directly to Section 4 with Country Activated */}
            <div className="border-t border-white/10 p-5 sm:p-6">
              <button
                type="button"
                onClick={() => onExploreCountryGallery(activeCountry.id)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
              >
                <span>View {activeCountry.name} Gallery</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
