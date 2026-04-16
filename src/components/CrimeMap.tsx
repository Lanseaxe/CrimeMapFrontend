import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import type { CrimeMapItem } from '../types/crime';
import MarkerClusterGroup from 'react-leaflet-cluster';
import styles from './CrimeMap.module.css';

interface CrimeMapProps {
  points: CrimeMapItem[];
}

const DEFAULT_CENTER: [number, number] = [43.2389, 76.8897];

export function CrimeMap({ points }: CrimeMapProps) {
  return (
    <div className={styles.mapWrapper}>
      <MapContainer center={DEFAULT_CENTER} zoom={11} scrollWheelZoom={true} className={styles.map}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MarkerClusterGroup>
          {points.map((item) => (
            <Marker key={item.rowId ?? item.sourceId} position={[item.latitude ?? 0, item.longitude ?? 0]}>
              <Popup>
                <div className={styles.popup}>
                  <h3>{item.primaryLabel}</h3>
                  <p>
                    <strong>District:</strong> {item.districtName}
                  </p>
                  <p>
                    <strong>Address:</strong> {item.fullAddress}
                  </p>
                  <p>
                    <strong>Severity:</strong> {item.severity}
                  </p>
                  <p>
                    <strong>Status:</strong> {item.statusText}
                  </p>
                  <p>
                    <strong>Occurred at:</strong> {new Date(item.occurredAt).toLocaleString()}
                  </p>
                  <p>
                    <strong>Source ID:</strong> {item.sourceId}
                  </p>
                  <p>
                    <strong>Offense count:</strong> {item.offenseCount}
                  </p>
                  <p>
                    <strong>Incident count:</strong> {item.incidentCount}
                  </p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MarkerClusterGroup>
      </MapContainer>
    </div>
  );
}
