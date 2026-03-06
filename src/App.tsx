import { useState, useEffect, useCallback } from 'react';
import { Header } from '@/sections/Header';
import { SummaryStats } from '@/sections/SummaryStats';
import { PartyResults } from '@/sections/PartyResults';
import { ProvinceResults } from '@/sections/ProvinceResults';
import { KeyRaces } from '@/sections/KeyRaces';
import { Footer } from '@/sections/Footer';
import { electionService } from '@/services/electionService';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';
import type { ElectionData } from '@/types/election';
import './App.css';

function App() {
  const [data, setData] = useState<ElectionData>(electionService.getData());
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Subscribe to data updates
  useEffect(() => {
    const unsubscribe = electionService.subscribe((newData) => {
      setData(newData);
    });

    // Start live updates
    const stopLiveUpdates = electionService.startLiveUpdates(30000);

    return () => {
      unsubscribe();
      stopLiveUpdates();
    };
  }, []);

  // Handle manual refresh
  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      await electionService.refreshData();
      toast.success('Data refreshed successfully', {
        description: 'Latest election results loaded',
        duration: 2000
      });
    } catch (error) {
      toast.error('Failed to refresh data', {
        description: 'Please try again later',
        duration: 3000
      });
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  const totalWins = electionService.getTotalWins();
  const totalLeads = electionService.getTotalLeads();

  return (
    <div className="min-h-screen bg-slate-50">
      <Header 
        onRefresh={handleRefresh} 
        isRefreshing={isRefreshing}
        lastUpdated={data.summary.lastUpdated}
      />
      
      <main>
        <SummaryStats 
          summary={data.summary}
          totalWins={totalWins}
          totalLeads={totalLeads}
        />
        
        <PartyResults 
          parties={data.nationalResults}
          totalSeats={data.summary.totalSeats}
        />
        
        <ProvinceResults 
          provinces={data.provinceResults}
        />
        
        <KeyRaces 
          races={data.keyRaces}
        />
      </main>

      <Footer 
        lastUpdated={data.summary.lastUpdated}
      />

      <Toaster position="top-right" />
    </div>
  );
}

export default App;
