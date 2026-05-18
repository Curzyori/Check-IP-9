import React from 'react';
import type { IPData } from '@/types/ip';
import { MapPin, Globe2, Building2, Clock, Radio } from 'lucide-react';

interface InfoGridProps {
  data: IPData;
}

export default function InfoGrid({ data }: InfoGridProps) {
  const getFlagEmoji = (countryCode: string) => {
    if (!countryCode) return '🌍';
    const codePoints = countryCode
      .toUpperCase()
      .split('')
      .map(char =>  127397 + char.charCodeAt(0));
    return String.fromCodePoint(...codePoints);
  };

  const fields = [
    {
      label: 'Country',
      value: `${getFlagEmoji(data.country_code)} ${data.country_name || 'Unknown'}`,
      icon: <Globe2 size={14} className="text-text-muted" />
    },
    {
      label: 'City',
      value: data.city || 'Unknown',
      icon: <MapPin size={14} className="text-text-muted" />
    },
    {
      label: 'Region',
      value: data.region || 'Unknown',
      icon: <MapPin size={14} className="text-text-muted" />
    },
    {
      label: 'ISP / Org',
      value: data.org ? (data.org.length > 30 ? data.org.substring(0, 30) + '...' : data.org) : 'Unknown',
      icon: <Building2 size={14} className="text-text-muted" />
    },
    {
      label: 'Timezone',
      value: data.timezone ? data.timezone.replace('_', ' ') : 'Unknown',
      icon: <Clock size={14} className="text-text-muted" />
    },
    {
      label: 'IP Version',
      value: data.version || 'Unknown',
      icon: <Radio size={14} className="text-text-muted" />
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-md gap-x-lg">
      {fields.map((field, idx) => (
        <div key={idx} className="flex flex-col gap-1">
          <div className="text-[0.75rem] font-medium uppercase tracking-[0.08em] text-text-secondary flex items-center gap-2">
            {field.icon}
            {field.label}
          </div>
          <div className="font-sans font-medium text-[0.875rem] text-text-primary">
            {field.value}
          </div>
        </div>
      ))}
    </div>
  );
}
