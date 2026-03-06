import { ExternalLink, Heart, Radio, Info } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface FooterProps {
  lastUpdated: string;
}

export function Footer({ lastUpdated }: FooterProps) {
  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-white font-bold text-lg mb-3 flex items-center gap-2">
              <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">ने</span>
              </div>
              Nepal Election 2082 Live by Manuja Shrestha
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Live election results for the Federal Parliament Election 2082. 
              Data sourced from official election commission sources.
            </p>
          </div>

          {/* Data Source */}
          <div>
            <h3 className="text-white font-bold text-lg mb-3">Data Source</h3>
            <div className="space-y-2">
              <a 
                href="https://election.ekantipur.com/?lng=eng" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Kantipur Election Portal
              </a>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Radio className="w-4 h-4 text-green-500" />
                <span>Live updates enabled</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Info className="w-4 h-4" />
                <span>Auto-refresh: 30 seconds</span>
              </div>
            </div>
          </div>

          {/* Last Updated */}
          <div>
            <h3 className="text-white font-bold text-lg mb-3">Last Updated</h3>
            <div className="bg-slate-800 rounded-lg p-3">
              <p className="text-sm text-slate-300">
                {formatDate(lastUpdated)}
              </p>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="outline" className="border-green-500 text-green-400 text-xs">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-1 animate-pulse" />
                  Live
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © 2082 (2025-2026) Nepal Election Commission. All rights reserved.
          </p>
          <p className="text-sm text-slate-500 flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> for democracy
          </p>
        </div>
      </div>
    </footer>
  );
}
