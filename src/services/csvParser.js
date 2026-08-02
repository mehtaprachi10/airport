import Papa from 'papaparse';

export const fetchAndParseCSV = async (fileName) => {
  try {
    const filePath = `/data/${fileName}`;
    const response = await fetch(filePath);

    if (!response.ok) {
      console.warn(`⚠️ Warning: ${fileName} not found at ${filePath}`);
      return [];
    }

    let csvText = await response.text();

    // Strip UTF-8 BOM if present
    if (csvText.charCodeAt(0) === 0xfeff) {
      csvText = csvText.slice(1);
    }

    return new Promise((resolve) => {
      Papa.parse(csvText, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: 'greedy',
        transformHeader: (header) =>
          header
            .replace(/^[\uFEFF\xFF\FE]/g, '')
            .replace(/['"]+/g, '')
            .trim()
            .toLowerCase()
            .replace(/[\s-]+/g, '_'),
        complete: (results) => {
          console.log(`✅ ${fileName} parsed (${results.data.length} rows)`);
          resolve(results.data);
        },
        error: (err) => {
          console.error(`❌ PapaParse Error parsing ${fileName}:`, err);
          resolve([]);
        },
      });
    });
  } catch (error) {
    console.error(`❌ Error fetching ${fileName}:`, error);
    return [];
  }
};

/**
 * Loads all airport operational datasets
 */
export const loadAllAirportData = async () => {
  const [
    flights,
    gateEvents,
    baggage,
    passengers,
    maintenance,
    staffShifts,
    securityScreening,
    retailTransactions
  ] = await Promise.all([
    fetchAndParseCSV('flights.csv'),
    fetchAndParseCSV('gate_events.csv'),
    fetchAndParseCSV('baggage.csv'),
    fetchAndParseCSV('passengers.csv'),
    fetchAndParseCSV('maintenance_logs.csv'),
    fetchAndParseCSV('staff_shifts.csv'),
    fetchAndParseCSV('security_screening.csv'),
    fetchAndParseCSV('retail_transactions.csv'),
  ]);

  return {
    flights,
    gateEvents,
    baggage,
    passengers,
    maintenance,
    staffShifts,
    securityScreening,
    retailTransactions,
  };
};