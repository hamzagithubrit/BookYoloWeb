import { useState, useCallback } from 'react';
import { scanListing, getScanHistory } from '../services/api';
import { isValidAirbnbUrl, normalizeAirbnbUrl } from '../utils';

interface ScanResult {
  id: string;
  listingUrl: string;
  listingTitle: string;
  realityScore: number;
  label: string;
  scanDate: string;
  plan: 'free' | 'deep-analysis';
  cached: boolean;
  results: any;
}

interface ScanState {
  isScanning: boolean;
  currentScan: any | null;
  scanHistory: ScanResult[];
  error: string | null;
}

export const useScan = () => {
  const [scanState, setScanState] = useState<ScanState>({
    isScanning: false,
    currentScan: null,
    scanHistory: [],
    error: null
  });

  const performScan = useCallback(async (url: string, plan: 'free' | 'deep-analysis') => {
    try {
      // Validate URL
      if (!isValidAirbnbUrl(url)) {
        setScanState(prev => ({
          ...prev,
          error: 'Please enter a valid Airbnb listing URL'
        }));
        return { success: false, error: 'Invalid URL' };
      }

      // Normalize URL
      const normalizedUrl = normalizeAirbnbUrl(url);
      
      setScanState(prev => ({
        ...prev,
        isScanning: true,
        error: null
      }));

      // Perform scan
      const result = await scanListing(normalizedUrl, plan);
      
      if (result.success) {
        // Create scan result for history
        const scanResult: ScanResult = {
          id: `scan-${Date.now()}`,
          listingUrl: normalizedUrl,
          listingTitle: `Listing ${result.metadata.listingId}`,
          realityScore: result.results.realityScore,
          label: result.results.label,
          scanDate: result.metadata.scanDate,
          plan: result.plan,
          cached: result.metadata.cached,
          results: result.results
        };

        setScanState(prev => ({
          ...prev,
          isScanning: false,
          currentScan: result,
          scanHistory: [scanResult, ...prev.scanHistory],
          error: null
        }));

        return { success: true, result };
      } else {
        setScanState(prev => ({
          ...prev,
          isScanning: false,
          error: result.error || 'Scan failed'
        }));
        return { success: false, error: result.error || 'Scan failed' };
      }
    } catch (error) {
      console.error('Scan error:', error);
      setScanState(prev => ({
        ...prev,
        isScanning: false,
        error: error instanceof Error ? error.message : 'An unexpected error occurred'
      }));
      return { success: false, error: 'An unexpected error occurred' };
    }
  }, []);

  const loadScanHistory = useCallback(async () => {
    try {
      const history = await getScanHistory();
      setScanState(prev => ({
        ...prev,
        scanHistory: history
      }));
    } catch (error) {
      console.error('Error loading scan history:', error);
    }
  }, []);

  const clearCurrentScan = useCallback(() => {
    setScanState(prev => ({
      ...prev,
      currentScan: null
    }));
  }, []);

  const clearError = useCallback(() => {
    setScanState(prev => ({
      ...prev,
      error: null
    }));
  }, []);

  const getScanById = useCallback((id: string) => {
    return scanState.scanHistory.find(scan => scan.id === id);
  }, [scanState.scanHistory]);

  const getScansByPlan = useCallback((plan: 'free' | 'deep-analysis') => {
    return scanState.scanHistory.filter(scan => scan.plan === plan);
  }, [scanState.scanHistory]);

  const getRecentScans = useCallback((limit: number = 10) => {
    return scanState.scanHistory.slice(0, limit);
  }, [scanState.scanHistory]);

  const getScanStats = useCallback(() => {
    const total = scanState.scanHistory.length;
    const freeScans = scanState.scanHistory.filter(scan => scan.plan === 'free').length;
    const deepScans = scanState.scanHistory.filter(scan => scan.plan === 'deep-analysis').length;
    const cachedScans = scanState.scanHistory.filter(scan => scan.cached).length;
    
    const averageScore = total > 0 
      ? scanState.scanHistory.reduce((sum, scan) => sum + scan.realityScore, 0) / total
      : 0;

    return {
      total,
      freeScans,
      deepScans,
      cachedScans,
      averageScore: Math.round(averageScore)
    };
  }, [scanState.scanHistory]);

  return {
    ...scanState,
    performScan,
    loadScanHistory,
    clearCurrentScan,
    clearError,
    getScanById,
    getScansByPlan,
    getRecentScans,
    getScanStats
  };
}; 