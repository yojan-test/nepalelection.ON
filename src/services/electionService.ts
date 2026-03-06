import type { ElectionData, PartyResult, ProvinceResult } from '@/types/election';

// API endpoint - works both locally and on Vercel
const API_URL = '/api/election';

class ElectionService {
  private data: ElectionData | null = null;
  private listeners: ((data: ElectionData) => void)[] = [];
  private refreshInterval: ReturnType<typeof setInterval> | null = null;

  constructor() {
    this.data = this.getDefaultData();
  }

  private getDefaultData(): ElectionData {
    return {
      summary: {
        totalSeats: 165,
        declaredSeats: 0,
        totalParties: 67,
        totalConstituencies: 165,
        lastUpdated: new Date().toISOString()
      },
      nationalResults: [
        { id: 7, name: 'Rastriya Swatantra Party', color: '#E6B800', wins: 0, leads: 36, total: 36 },
        { id: 1, name: 'CPN-UML', color: '#DC143C', wins: 0, leads: 6, total: 6 },
        { id: 2, name: 'Nepali Congress', color: '#228B22', wins: 0, leads: 2, total: 2 },
        { id: 9, name: 'Nepali Communist Party', color: '#FF4500', wins: 0, leads: 1, total: 1 },
        { id: 3, name: 'Rastriya Prajatantra Party', color: '#FFD700', wins: 0, leads: 0, total: 0 },
        { id: 6, name: 'Janata Samjbadi Party-Nepal', color: '#FF6347', wins: 0, leads: 0, total: 0 },
        { id: 11, name: 'Shram Sanskriti Party', color: '#4169E1', wins: 0, leads: 0, total: 0 },
        { id: 12, name: 'Nepal Communist Party (Maoist)', color: '#8B0000', wins: 0, leads: 0, total: 0 },
        { id: 13, name: 'Ujaylo Nepal Party', color: '#00CED1', wins: 0, leads: 0, total: 0 },
        { id: 22, name: 'Janamat Party', color: '#9370DB', wins: 0, leads: 0, total: 0 },
        { id: 36, name: 'Nagarik Unmukti Party', color: '#20B2AA', wins: 0, leads: 0, total: 0 },
        { id: 17, name: 'Rastriya Mukti Party Nepal', color: '#DDA0DD', wins: 0, leads: 0, total: 0 },
        { id: 99, name: 'Others', color: '#808080', wins: 0, leads: 0, total: 0 }
      ],
      provinceResults: [
        { name: 'Koshi', districts: 14, seats: 28, parties: [{ id: 7, name: 'Rastriya Swatantra Party', color: '#E6B800', wins: 0, leads: 6, total: 6 }, { id: 1, name: 'CPN-UML', color: '#DC143C', wins: 0, leads: 2, total: 2 }] },
        { name: 'Madhesh', districts: 8, seats: 32, parties: [{ id: 7, name: 'Rastriya Swatantra Party', color: '#E6B800', wins: 0, leads: 5, total: 5 }] },
        { name: 'Bagmati', districts: 13, seats: 33, parties: [{ id: 7, name: 'Rastriya Swatantra Party', color: '#E6B800', wins: 0, leads: 13, total: 13 }, { id: 1, name: 'CPN-UML', color: '#DC143C', wins: 0, leads: 2, total: 2 }] },
        { name: 'Gandaki', districts: 11, seats: 18, parties: [{ id: 7, name: 'Rastriya Swatantra Party', color: '#E6B800', wins: 0, leads: 4, total: 4 }, { id: 2, name: 'Nepali Congress', color: '#228B22', wins: 0, leads: 1, total: 1 }] },
        { name: 'Lumbini', districts: 12, seats: 26, parties: [{ id: 7, name: 'Rastriya Swatantra Party', color: '#E6B800', wins: 0, leads: 6, total: 6 }, { id: 1, name: 'CPN-UML', color: '#DC143C', wins: 0, leads: 2, total: 2 }, { id: 2, name: 'Nepali Congress', color: '#228B22', wins: 0, leads: 1, total: 1 }] },
        { name: 'Karnali', districts: 10, seats: 12, parties: [{ id: 9, name: 'Nepali Communist Party', color: '#FF4500', wins: 0, leads: 1, total: 1 }] },
        { name: 'Sudurpaschim', districts: 9, seats: 16, parties: [] }
      ],
      keyRaces: [
        {
          id: 'jhapa-5',
          name: 'Jhapa-5',
          province: 'Koshi',
          district: 'Jhapa',
          candidates: [
            { id: 1, name: 'Balendra Shah', party: 'Rastriya Swatantra Party', partyId: 7, votes: 3160, isLeading: true },
            { id: 2, name: 'KP Sharma Oli', party: 'CPN-UML', partyId: 1, votes: 1361 }
          ],
          totalVotes: 4521,
          countedVotes: 4521,
          status: 'counting'
        },
        {
          id: 'lalitpur-3',
          name: 'Lalitpur-3',
          province: 'Bagmati',
          district: 'Lalitpur',
          candidates: [
            { id: 3, name: 'Tosima Karki', party: 'Rastriya Swatantra Party', partyId: 7, votes: 1748, isLeading: true },
            { id: 4, name: 'Jitendra Kumar Shrestha', party: 'Nepali Congress', partyId: 2, votes: 168 },
            { id: 5, name: 'Raj Kaji Maharjan', party: 'Nepali Communist Party', partyId: 9, votes: 35 }
          ],
          totalVotes: 1951,
          countedVotes: 1951,
          status: 'counting'
        }
      ],
      popularCandidates: []
    };
  }

  // Fetch live data from API
  async fetchLiveData(): Promise<ElectionData> {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      this.data = data;
      this.notifyListeners();
      return data;
    } catch (error) {
      console.error('Error fetching live data:', error);
      // Return default data if API fails
      return this.getDefaultData();
    }
  }

  // Get current election data
  getData(): ElectionData {
    return this.data || this.getDefaultData();
  }

  // Subscribe to data changes
  subscribe(callback: (data: ElectionData) => void): () => void {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }

  // Notify all listeners
  private notifyListeners() {
    if (this.data) {
      this.listeners.forEach(callback => callback(this.data!));
    }
  }

  // Start live updates from API every 30 seconds
  startLiveUpdates(intervalMs: number = 30000) {
    // Fetch immediately
    this.fetchLiveData();

    if (this.refreshInterval) {
      clearInterval(this.refreshInterval);
    }

    this.refreshInterval = setInterval(() => {
      this.fetchLiveData();
    }, intervalMs);

    return () => this.stopLiveUpdates();
  }

  stopLiveUpdates() {
    if (this.refreshInterval) {
      clearInterval(this.refreshInterval);
      this.refreshInterval = null;
    }
  }

  // Force a data refresh
  async refreshData(): Promise<ElectionData> {
    return this.fetchLiveData();
  }

  // Get party by ID
  getPartyById(id: number): PartyResult | undefined {
    return this.data?.nationalResults.find(p => p.id === id);
  }

  // Get province results
  getProvinceResults(provinceName: string): ProvinceResult | undefined {
    return this.data?.provinceResults.find(p => p.name === provinceName);
  }

  // Get top parties by total (wins + leads)
  getTopParties(limit: number = 5): PartyResult[] {
    if (!this.data) return [];
    return [...this.data.nationalResults]
      .sort((a, b) => b.total - a.total)
      .slice(0, limit);
  }

  // Get total leads across all parties
  getTotalLeads(): number {
    if (!this.data) return 0;
    return this.data.nationalResults.reduce((sum, p) => sum + p.leads, 0);
  }

  // Get total wins across all parties
  getTotalWins(): number {
    if (!this.data) return 0;
    return this.data.nationalResults.reduce((sum, p) => sum + p.wins, 0);
  }
}

// Export singleton instance
export const electionService = new ElectionService();
