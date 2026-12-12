import React from 'react';
import AnimatedCounter from '../ui/AnimatedCounter';
import { siteConfig } from '../../data/siteConfig';

export default function TrustMetricsSection() {
  return (
    <section className="relative w-full bg-[#060E10] border-t border-b border-white/10">
      <div className="w-full px-6 sm:px-10 lg:px-16 py-12 lg:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-10 sm:gap-x-10 lg:gap-x-12 lg:divide-x lg:divide-white/10">
        {siteConfig.trustMetrics.map((stat, idx) => (
          <div
            key={stat.label}
            className={idx > 0 ? 'lg:pl-10' : ''}
          >
            <AnimatedCounter
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              description={stat.description}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
