import { useState, useEffect } from 'react';
import { Radio, RefreshCw, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  onRefresh: () => void;
  isRefreshing: boolean;
  lastUpdated: string;
}

export function Header({ onRefresh, isRefreshing, lastUpdated }: HeaderProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  const formatLastUpdated = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  return (
    <header className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Logo and Title */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">ने</span>
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold tracking-tight">
                Nepal Election 2082 Live by Manuja Shrestha
              </h1>
              <p className="text-xs md:text-sm text-slate-300">
                Federal Parliament Election - Live Results
              </p>
            </div>
          </div>

          {/* Live Indicator and Actions */}
          <div className="flex items-center gap-4">
            {/* Live Badge */}
            <div className="flex items-center gap-2 bg-red-600/20 border border-red-500/50 rounded-full px-3 py-1.5">
              <Radio className="w-4 h-4 text-red-500 animate-pulse" />
              <span className="text-red-400 font-semibold text-sm uppercase tracking-wider">Live</span>
            </div>

            {/* Last Updated */}
            <div className="hidden md:flex items-center gap-2 text-slate-400 text-sm">
              <Clock className="w-4 h-4" />
              <span>Updated: {formatLastUpdated(lastUpdated)}</span>
            </div>

            {/* Refresh Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={onRefresh}
              disabled={isRefreshing}
              className="border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white"
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>
        </div>

        {/* Current Time Bar */}
        <div className="mt-4 pt-3 border-t border-slate-700 flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-slate-400">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>Auto-refresh enabled (30s)</span>
          </div>
          <div className="text-slate-300 font-mono">
            {formatTime(currentTime)}
          </div>
        </div>
      </div>
    </header>
  );
}
