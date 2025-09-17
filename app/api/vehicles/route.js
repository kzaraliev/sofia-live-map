import fetch from 'node-fetch';
import pkg from 'gtfs-realtime-bindings';
const { transit_realtime } = pkg;

const VEHICLE_POSITIONS_URL = 'https://gtfs.sofiatraffic.bg/api/v1/vehicle-positions';

export async function GET() {
  try {
    const response = await fetch(VEHICLE_POSITIONS_URL);
    if (!response.ok) {
      return new Response(JSON.stringify({ error: 'Failed to fetch vehicle positions' }), { status: 500 });
    }

    const buffer = await response.arrayBuffer();
    const feed = transit_realtime.FeedMessage.decode(new Uint8Array(buffer));

    const vehicles = feed.entity
      .filter(e => e.vehicle)
      .map(e => ({
        vehicleId: e.vehicle.vehicle?.id || null,
        tripId: e.vehicle.trip?.tripId || null,
        routeId: e.vehicle.trip?.routeId || null,
        lat: e.vehicle.position?.latitude,
        lon: e.vehicle.position?.longitude,
        speed: e.vehicle.position?.speed || null, // Speed in m/s
        bearing: e.vehicle.position?.bearing || null,
        timestamp: e.vehicle.timestamp || null, // Unix timestamp
      }));

    return new Response(JSON.stringify({ vehicles }), { status: 200 });
  } catch (err) {
    console.error('Error fetching vehicle positions:', err);
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
  }
}
