"use client";

import dynamic from "next/dynamic";
import type { MapMarker } from "./MapInner";

const MapInner = dynamic(() => import("./MapInner"), {
  ssr: false,
  loading: () => <div className="size-full animate-pulse bg-mist" />,
});

export default function MapView(props: {
  markers: MapMarker[];
  openLabel: string;
  zoom?: number;
  className?: string;
}) {
  return (
    <div className={`isolate overflow-hidden rounded-3xl ring-1 ring-line ${props.className ?? "h-96"}`}>
      <MapInner markers={props.markers} openLabel={props.openLabel} zoom={props.zoom} />
    </div>
  );
}
