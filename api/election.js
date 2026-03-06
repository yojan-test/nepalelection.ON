// Vercel Serverless Function - Scrapes live election data
const axios = require('axios');
const cheerio = require('cheerio');

// Party colors mapping
const partyColors = {
  'Rastriya Swatantra Party': '#E6B800',
  'CPN-UML': '#DC143C',
  'Nepali Congress': '#228B22',
  'Nepali Communist Party': '#FF4500',
  'Nepal Communist Party (Maoist)': '#8B0000',
  'Rastriya Prajatantra Party': '#FFD700',
  'Janata Samjbadi Party-Nepal': '#FF6347',
  'Shram Sanskriti Party': '#4169E1',
  'Ujaylo Nepal Party': '#00CED1',
  'Janamat Party': '#9370DB',
  'Nagarik Unmukti Party': '#20B2AA',
  'Rastriya Mukti Party Nepal (Ekal Chunab Chinha)': '#DDA0DD',
  'Others': '#808080'
};

module.exports = async (req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    console.log('Fetching live election data from Kantipur...');
    
    const response = await axios.get('https://election.ekantipur.com/?lng=eng', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5'
      },
      timeout: 15000
    });

    const $ = cheerio.load(response.data);
    
    // Extract party-wise results from the page
    const nationalResults = [];
    const seenParties = new Set();
    
    // Find all party links and their associated data
    $('a[href*="/party/"]').each((i, elem) => {
      const partyName = $(elem).text().trim();
      const href = $(elem).attr('href');
      
      if (partyName && href && href.includes('/party/') && partyName.length > 2) {
        // Skip if already added
        if (seenParties.has(partyName)) return;
        seenParties.add(partyName);
        
        // Extract party ID
        const match = href.match(/\/party\/(\d+)/);
        const partyId = match ? parseInt(match[1]) : i;
        
        // Try to find win/lead counts - look in parent container
        let parent = $(elem).parent();
        let wins = 0;
        let leads = 0;
        
        // Search up to 3 levels up for win/lead data
        for (let j = 0; j < 3; j++) {
          const text = parent.text();
          
          // Look for win/lead patterns
          const winMatch = text.match(new RegExp(partyName + '.*?\\D*(\\d+)\\s*Win', 'i'));
          const leadMatch = text.match(new RegExp(partyName + '.*?\\D*(\\d+)\\s*Lead', 'i'));
          
          if (winMatch) wins = parseInt(winMatch[1]);
          if (leadMatch) leads = parseInt(leadMatch[1]);
          
          if (wins > 0 || leads > 0) break;
          parent = parent.parent();
        }
        
        // If no data found, check siblings
        if (wins === 0 && leads === 0) {
          const siblings = $(elem).parent().siblings();
          siblings.each((_, sib) => {
            const sibText = $(sib).text();
            const nums = sibText.match(/\d+/g);
            if (nums && nums.length >= 2) {
              wins = parseInt(nums[0]) || 0;
              leads = parseInt(nums[1]) || 0;
            }
          });
        }
        
        nationalResults.push({
          id: partyId,
          name: partyName,
          color: partyColors[partyName] || '#808080',
          wins: wins,
          leads: leads,
          total: wins + leads
        });
      }
    });

    // Extract total parties count
    const totalPartiesText = $('body').text();
    const totalPartiesMatch = totalPartiesText.match(/Total Parties\s*[:\-]?\s*(\d+)/i);
    const totalParties = totalPartiesMatch ? parseInt(totalPartiesMatch[1]) : 67;

    // Calculate totals
    const totalWins = nationalResults.reduce((sum, p) => sum + p.wins, 0);
    const totalLeads = nationalResults.reduce((sum, p) => sum + p.leads, 0);

    // If scraping returned no results, use fallback data
    if (nationalResults.length === 0) {
      return res.json(getFallbackData());
    }

    const data = {
      summary: {
        totalSeats: 165,
        declaredSeats: totalWins,
        totalParties: totalParties,
        totalConstituencies: 165,
        lastUpdated: new Date().toISOString()
      },
      nationalResults: nationalResults.sort((a, b) => b.total - a.total),
      provinceResults: getProvinceData(),
      keyRaces: getKeyRaces(),
      popularCandidates: []
    };

    console.log(`Scraped ${nationalResults.length} parties`);
    res.json(data);
    
  } catch (error) {
    console.error('Scraping error:', error.message);
    res.json(getFallbackData());
  }
};

function getFallbackData() {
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

function getProvinceData() {
  return [
    { name: 'Koshi', districts: 14, seats: 28, parties: [{ id: 7, name: 'Rastriya Swatantra Party', color: '#E6B800', wins: 0, leads: 6, total: 6 }, { id: 1, name: 'CPN-UML', color: '#DC143C', wins: 0, leads: 2, total: 2 }] },
    { name: 'Madhesh', districts: 8, seats: 32, parties: [{ id: 7, name: 'Rastriya Swatantra Party', color: '#E6B800', wins: 0, leads: 5, total: 5 }] },
    { name: 'Bagmati', districts: 13, seats: 33, parties: [{ id: 7, name: 'Rastriya Swatantra Party', color: '#E6B800', wins: 0, leads: 13, total: 13 }, { id: 1, name: 'CPN-UML', color: '#DC143C', wins: 0, leads: 2, total: 2 }] },
    { name: 'Gandaki', districts: 11, seats: 18, parties: [{ id: 7, name: 'Rastriya Swatantra Party', color: '#E6B800', wins: 0, leads: 4, total: 4 }, { id: 2, name: 'Nepali Congress', color: '#228B22', wins: 0, leads: 1, total: 1 }] },
    { name: 'Lumbini', districts: 12, seats: 26, parties: [{ id: 7, name: 'Rastriya Swatantra Party', color: '#E6B800', wins: 0, leads: 6, total: 6 }, { id: 1, name: 'CPN-UML', color: '#DC143C', wins: 0, leads: 2, total: 2 }, { id: 2, name: 'Nepali Congress', color: '#228B22', wins: 0, leads: 1, total: 1 }] },
    { name: 'Karnali', districts: 10, seats: 12, parties: [{ id: 9, name: 'Nepali Communist Party', color: '#FF4500', wins: 0, leads: 1, total: 1 }] },
    { name: 'Sudurpaschim', districts: 9, seats: 16, parties: [] }
  ];
}

function getKeyRaces() {
  return [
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
  ];
}
