import { useState } from 'react';
import {
  Bluetooth,
  Battery,
  RefreshCw,
  CheckCircle,
  XCircle,
  Wifi,
} from 'lucide-react';
import Layout from '../../components/Layout';
import toast from 'react-hot-toast';

/* ✅ Local device type (avoids mockData dependency issues) */
interface Device {
  id: string;
  name: string;
  address: string;
  connected: boolean;
  batteryLevel?: number;
  lastCalibration?: Date;
  firmwareVersion?: string;
}

/* ✅ Local mock data */
const initialDevices: Device[] = [
  {
    id: 'dev1',
    name: 'QFIT Aura Device #001',
    address: '00:1B:44:11:3A:B7',
    connected: true,
    batteryLevel: 85,
    lastCalibration: new Date('2024-01-15'),
    firmwareVersion: 'v2.1.3',
  },
  {
    id: 'dev2',
    name: 'QFIT Aura Device #002',
    address: '00:1B:44:11:3A:B8',
    connected: false,
    batteryLevel: 42,
    firmwareVersion: 'v2.1.2',
  },
];

const DeviceConnection = () => {
  const [devices, setDevices] = useState<Device[]>(initialDevices);
  const [isScanning, setIsScanning] = useState(false);

  const handleConnect = (deviceId: string) => {
    setDevices(prev =>
      prev.map(d =>
        d.id === deviceId ? { ...d, connected: true } : d
      )
    );
    toast.success('Device connected successfully!');
  };

  const handleDisconnect = (deviceId: string) => {
    setDevices(prev =>
      prev.map(d =>
        d.id === deviceId ? { ...d, connected: false } : d
      )
    );
    toast.success('Device disconnected');
  };

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      toast.success('Scan complete');
    }, 2000);
  };

  return (
    <Layout>
      <div className="p-4 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold">Bluetooth Devices</h1>
          <button
            onClick={handleScan}
            disabled={isScanning}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50"
          >
            <RefreshCw
              className={`w-4 h-4 ${isScanning ? 'animate-spin' : ''}`}
            />
            Scan
          </button>
        </div>

        {/* Device List */}
        {devices.map(device => (
          <div key={device.id} className="bg-white p-4 rounded-xl shadow-sm">
            <div className="flex justify-between mb-3">
              <div className="flex gap-3 items-center">
                <Bluetooth
                  className={`w-6 h-6 ${
                    device.connected ? 'text-green-600' : 'text-gray-400'
                  }`}
                />
                <div>
                  <h3 className="font-semibold">{device.name}</h3>
                  <p className="text-sm text-gray-500">{device.address}</p>
                </div>
              </div>
              {device.connected ? (
                <CheckCircle className="w-6 h-6 text-green-600" />
              ) : (
                <XCircle className="w-6 h-6 text-gray-400" />
              )}
            </div>

            <div className="space-y-2 mb-3 text-sm text-gray-600">
              {device.batteryLevel !== undefined && (
                <div className="flex items-center gap-2">
                  <Battery className="w-4 h-4" />
                  {device.batteryLevel}%
                </div>
              )}
              {device.firmwareVersion && (
                <div className="flex items-center gap-2">
                  <Wifi className="w-4 h-4" />
                  {device.firmwareVersion}
                </div>
              )}
            </div>

            {device.connected ? (
              <button
                onClick={() => handleDisconnect(device.id)}
                className="w-full bg-red-600 text-white py-2 rounded-lg"
              >
                Disconnect
              </button>
            ) : (
              <button
                onClick={() => handleConnect(device.id)}
                className="w-full bg-blue-600 text-white py-2 rounded-lg"
              >
                Connect
              </button>
            )}
          </div>
        ))}
      </div>
    </Layout>
  );
};

export default DeviceConnection;
