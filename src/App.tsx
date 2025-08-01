import React, { useState, useEffect } from 'react';
import { Wifi, Shield, Lock, Unlock, QrCode, Scan, RefreshCw, Signal } from 'lucide-react';

interface WiFiNetwork {
  ssid: string;
  strength: number;
  security: 'WPA2' | 'WPA3' | 'WEP' | 'Open';
  frequency: string;
  channel: number;
}

function App() {
  const [networks, setNetworks] = useState<WiFiNetwork[]>([]);
  const [scanning, setScanning] = useState(false);
  const [selectedNetwork, setSelectedNetwork] = useState<WiFiNetwork | null>(null);
  const [showQRCode, setShowQRCode] = useState(false);
  const [password, setPassword] = useState('');

  // Mock WiFi networks data
  const mockNetworks: WiFiNetwork[] = [
    { ssid: 'HomeNetwork_5G', strength: 95, security: 'WPA3', frequency: '5GHz', channel: 149 },
    { ssid: 'CoffeeShop_WiFi', strength: 78, security: 'WPA2', frequency: '2.4GHz', channel: 6 },
    { ssid: 'NETGEAR_2G', strength: 65, security: 'WPA2', frequency: '2.4GHz', channel: 1 },
    { ssid: 'OpenNetwork', strength: 45, security: 'Open', frequency: '2.4GHz', channel: 11 },
    { ssid: 'Enterprise_Corp', strength: 82, security: 'WPA2', frequency: '5GHz', channel: 36 },
    { ssid: 'SmartHome_IoT', strength: 38, security: 'WEP', frequency: '2.4GHz', channel: 3 },
    { ssid: 'Gaming_Router', strength: 72, security: 'WPA3', frequency: '5GHz', channel: 157 },
    { ssid: 'Mobile_Hotspot', strength: 55, security: 'WPA2', frequency: '2.4GHz', channel: 8 },
  ];

  const scanNetworks = async () => {
    setScanning(true);
    // Simulate scanning delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    setNetworks(mockNetworks.sort((a, b) => b.strength - a.strength));
    setScanning(false);
  };

  useEffect(() => {
    scanNetworks();
  }, []);

  const getSignalColor = (strength: number) => {
    if (strength >= 80) return 'text-green-500';
    if (strength >= 60) return 'text-yellow-500';
    if (strength >= 40) return 'text-orange-500';
    return 'text-red-500';
  };

  const getSignalBars = (strength: number) => {
    const bars = Math.ceil(strength / 25);
    return Array.from({ length: 4 }, (_, i) => (
      <div
        key={i}
        className={`w-1 bg-current rounded-sm ${
          i < bars ? 'opacity-100' : 'opacity-30'
        }`}
        style={{ height: `${(i + 1) * 3 + 2}px` }}
      />
    ));
  };

  const generateQRCode = (network: WiFiNetwork, password: string) => {
    const wifiString = `WIFI:T:${network.security};S:${network.ssid};P:${password};H:false;;`;
    // This is a simplified QR code representation
    return wifiString;
  };

  const SecurityIcon = ({ security }: { security: string }) => {
    switch (security) {
      case 'WPA3':
        return <Shield className="w-4 h-4 text-green-600" />;
      case 'WPA2':
        return <Lock className="w-4 h-4 text-blue-600" />;
      case 'WEP':
        return <Lock className="w-4 h-4 text-orange-600" />;
      case 'Open':
        return <Unlock className="w-4 h-4 text-red-600" />;
      default:
        return <Lock className="w-4 h-4 text-gray-600" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      {/* Header */}
      <div className="bg-black/20 backdrop-blur-sm border-b border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Wifi className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">WiFi Network Analyzer</h1>
                <p className="text-sm text-gray-300">Professional Network Management Tool</p>
              </div>
            </div>
            <button
              onClick={scanNetworks}
              disabled={scanning}
              className="flex items-center space-x-2 bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-700 hover:to-purple-700 text-white px-4 py-2 rounded-lg transition-all duration-200 disabled:opacity-50"
            >
              {scanning ? (
                <RefreshCw className="w-5 h-5 animate-spin" />
              ) : (
                <Scan className="w-5 h-5" />
              )}
              <span>{scanning ? 'Scanning...' : 'Scan Networks'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Developer Info */}
      <div className="bg-gradient-to-r from-purple-600/20 to-cyan-600/20 backdrop-blur-sm border-b border-white/10">
        <div className="container mx-auto px-6 py-3">
          <div className="text-center">
            <h2 className="text-lg font-semibold text-white mb-1">Mr Smile - King of Hacks</h2>
            <p className="text-sm text-gray-300">Advanced Network Security & Analysis Solutions</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Networks List */}
          <div className="lg:col-span-2">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 p-6">
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center">
                <Signal className="w-5 h-5 mr-2" />
                Available Networks ({networks.length})
              </h2>
              
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {networks.map((network, index) => (
                  <div
                    key={index}
                    onClick={() => setSelectedNetwork(network)}
                    className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 hover:scale-[1.02] ${
                      selectedNetwork?.ssid === network.ssid
                        ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border-cyan-400/50'
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <SecurityIcon security={network.security} />
                        <div>
                          <h3 className="font-medium text-white">{network.ssid}</h3>
                          <p className="text-sm text-gray-300">
                            {network.security} • {network.frequency} • Ch {network.channel}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className={`text-sm font-medium ${getSignalColor(network.strength)}`}>
                          {network.strength}%
                        </span>
                        <div className={`flex items-end space-x-0.5 h-4 ${getSignalColor(network.strength)}`}>
                          {getSignalBars(network.strength)}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Network Details & QR Code */}
          <div className="space-y-6">
            {selectedNetwork && (
              <div className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Network Details</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">SSID</label>
                    <p className="text-white bg-white/5 rounded-lg px-3 py-2">{selectedNetwork.ssid}</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Security</label>
                    <div className="flex items-center space-x-2 bg-white/5 rounded-lg px-3 py-2">
                      <SecurityIcon security={selectedNetwork.security} />
                      <span className="text-white">{selectedNetwork.security}</span>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Signal Strength</label>
                    <div className="flex items-center space-x-2 bg-white/5 rounded-lg px-3 py-2">
                      <div className={`flex items-end space-x-0.5 h-4 ${getSignalColor(selectedNetwork.strength)}`}>
                        {getSignalBars(selectedNetwork.strength)}
                      </div>
                      <span className={`font-medium ${getSignalColor(selectedNetwork.strength)}`}>
                        {selectedNetwork.strength}%
                      </span>
                    </div>
                  </div>

                  {selectedNetwork.security !== 'Open' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1">Password</label>
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter network password"
                        className="w-full bg-white/5 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                  )}

                  <button
                    onClick={() => setShowQRCode(!showQRCode)}
                    className="w-full bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-700 hover:to-purple-700 text-white px-4 py-2 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2"
                  >
                    <QrCode className="w-5 h-5" />
                    <span>{showQRCode ? 'Hide QR Code' : 'Generate QR Code'}</span>
                  </button>
                </div>
              </div>
            )}

            {showQRCode && selectedNetwork && (
              <div className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">WiFi QR Code</h3>
                <div className="bg-white rounded-lg p-4 text-center">
                  <div className="w-48 h-48 mx-auto bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-400">
                    <div className="text-center">
                      <QrCode className="w-16 h-16 text-gray-600 mx-auto mb-2" />
                      <p className="text-xs text-gray-600 font-mono break-all px-2">
                        {generateQRCode(selectedNetwork, password)}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">Scan to connect to {selectedNetwork.ssid}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black/30 backdrop-blur-sm border-t border-white/10 mt-16">
        <div className="container mx-auto px-6 py-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">MS</span>
              </div>
              <h3 className="text-xl font-bold text-white">Mr Smile Modders</h3>
            </div>
            <p className="text-gray-300 mb-2">Professional Network Security & Analysis Solutions</p>
            <p className="text-sm text-gray-400">
              Developer: Mr Smile © 2025 | King of Hacks | Network Management Specialist
            </p>
            <div className="mt-4 pt-4 border-t border-white/10">
              <p className="text-xs text-gray-500">
                This tool is designed for legitimate network management and analysis purposes only.
                Always ensure you have proper authorization before scanning or accessing networks.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;