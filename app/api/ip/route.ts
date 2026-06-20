import { NextRequest, NextResponse } from 'next/server';
import type { IPData } from '@/types/ip';

function getClientIp(request: NextRequest): string {
  let ip = request.headers.get('x-forwarded-for') || request.ip || '';
  
  if (ip && ip.includes(',')) {
    ip = ip.split(',')[0].trim();
  }
  
  // If loopback or local, return empty so the API uses the request source IP (works for localhost dev)
  if (ip === '::1' || ip === '127.0.0.1' || ip.startsWith('fe80') || !ip) {
    return '';
  }
  
  return ip;
}

async function fetchFromIpApiCo(clientIp: string): Promise<IPData> {
  const url = clientIp ? `https://ipapi.co/${clientIp}/json/` : 'https://ipapi.co/json/';
  const res = await fetch(url, {
    headers: { 'Accept': 'application/json' },
    cache: 'no-store'
  });
  if (!res.ok) {
    throw new Error(`ipapi.co failed with status ${res.status}`);
  }
  const data = await res.json();
  if (data.error) {
    throw new Error(`ipapi.co returned error: ${data.reason || 'Unknown error'}`);
  }
  return {
    ip: data.ip,
    city: data.city || 'Unknown',
    region: data.region || 'Unknown',
    country_name: data.country_name || 'Unknown',
    country_code: data.country_code || 'Unknown',
    org: data.org || 'Unknown',
    timezone: data.timezone || 'Unknown',
    version: data.version || 'IPv4'
  };
}

async function fetchFromIpWhoIs(clientIp: string): Promise<IPData> {
  const url = clientIp ? `https://ipwho.is/${clientIp}` : 'https://ipwho.is/';
  const res = await fetch(url, {
    cache: 'no-store'
  });
  if (!res.ok) {
    throw new Error(`ipwho.is failed with status ${res.status}`);
  }
  const data = await res.json();
  if (data.success === false) {
    throw new Error(`ipwho.is failed: ${data.message || 'Unknown error'}`);
  }
  return {
    ip: data.ip,
    city: data.city || 'Unknown',
    region: data.region || 'Unknown',
    country_name: data.country || 'Unknown',
    country_code: data.country_code || 'Unknown',
    org: data.connection?.isp || data.connection?.org || 'Unknown',
    timezone: data.timezone?.id || 'Unknown',
    version: data.type || 'IPv4'
  };
}

async function fetchFromIpApiCom(clientIp: string): Promise<IPData> {
  const url = clientIp ? `http://ip-api.com/json/${clientIp}` : 'http://ip-api.com/json/';
  const res = await fetch(url, {
    cache: 'no-store'
  });
  if (!res.ok) {
    throw new Error(`ip-api.com failed with status ${res.status}`);
  }
  const data = await res.json();
  if (data.status === 'fail') {
    throw new Error(`ip-api.com failed: ${data.message || 'Unknown error'}`);
  }
  return {
    ip: data.query,
    city: data.city || 'Unknown',
    region: data.regionName || 'Unknown',
    country_name: data.country || 'Unknown',
    country_code: data.countryCode || 'Unknown',
    org: data.isp || data.org || 'Unknown',
    timezone: data.timezone || 'Unknown',
    version: data.query?.includes(':') ? 'IPv6' : 'IPv4'
  };
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const queryIp = searchParams.get('ip')?.trim();

  // If a specific IP is provided via ?ip=, use it; otherwise detect client IP
  const clientIp = queryIp || getClientIp(request);
  
  console.log(`Fetching IP data for: ${clientIp || 'Localhost/Server (auto-detect)'}`);

  // Layer 1: ipapi.co
  try {
    console.log('Attempting Layer 1 (ipapi.co)...');
    const data = await fetchFromIpApiCo(clientIp);
    return NextResponse.json(data, {
      headers: { 'Cache-Control': 'no-store, max-age=0' }
    });
  } catch (err1: any) {
    console.warn('Layer 1 failed:', err1.message || err1);

    // Layer 2: ipwho.is
    try {
      console.log('Attempting Layer 2 (ipwho.is)...');
      const data = await fetchFromIpWhoIs(clientIp);
      return NextResponse.json(data, {
        headers: { 'Cache-Control': 'no-store, max-age=0' }
      });
    } catch (err2: any) {
      console.warn('Layer 2 failed:', err2.message || err2);

      // Layer 3: ip-api.com
      try {
        console.log('Attempting Layer 3 (ip-api.com)...');
        const data = await fetchFromIpApiCom(clientIp);
        return NextResponse.json(data, {
          headers: { 'Cache-Control': 'no-store, max-age=0' }
        });
      } catch (err3: any) {
        console.error('All layers failed to fetch IP data:', err3.message || err3);
        return NextResponse.json({ error: 'Failed to detect IP from all sources' }, { status: 500 });
      }
    }
  }
}
