import React from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import type { CreatorChannel } from '../config/channels';

interface ChannelCardProps {
  channel: CreatorChannel;
}

export const ChannelCard: React.FC<ChannelCardProps> = ({ channel }) => {
  const isPrimary = Boolean(channel.isPrimary);

  return (
    <article
      className={`flex h-full flex-col rounded-lg border p-6 transition-colors ${
        isPrimary
          ? 'border-[#128487]/50 bg-[#F3FBFB]'
          : 'border-[#E3E7EC] bg-white hover:border-[#128487]/40'
      }`}
    >
      <div className="flex items-start gap-4">
        {/* Channel Logo / Profile Image */}
        <div
          className={`flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border ${
            isPrimary
              ? 'border-[#128487]/35 bg-white p-2.5 shadow-sm'
              : 'border-[#E3E7EC] bg-[#F6F7F9] shadow-sm'
          }`}
        >
          {channel.logoUrl ? (
            <img
              src={channel.logoUrl}
              alt={`${channel.name} logo`}
              loading="lazy"
              className={`h-full w-full ${isPrimary ? 'object-contain' : 'object-cover object-top'}`}
            />
          ) : (
            <span className="font-display text-lg font-extrabold text-[#128487]">
              {channel.name
                .split(' ')
                .map((w) => w[0])
                .join('')
                .slice(0, 2)
                .toUpperCase()}
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-lg font-extrabold text-[#141C24]">
              {channel.name}
            </h3>
            {isPrimary && (
              <span className="rounded bg-[#128487] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-white">
                Main
              </span>
            )}
          </div>
          <p className="mt-0.5 text-xs font-semibold text-[#128487]">{channel.handle}</p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-[#55606E]">{channel.description}</p>

      <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
        <a
          href={channel.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 rounded-md px-4 py-2.5 text-xs font-bold uppercase tracking-[0.06em] transition-colors ${
            isPrimary
              ? 'bg-[#DC143C] text-white hover:bg-[#B81031]'
              : 'bg-[#003893] text-white hover:bg-[#002A70]'
          }`}
        >
          <Play className="h-3 w-3 fill-current" />
          Visit Channel
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
        <a
          href={channel.subscribeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center rounded-md border border-[#CBD2DA] bg-white px-3.5 py-2.5 text-xs font-bold uppercase tracking-[0.06em] text-[#141C24] transition-colors hover:border-[#128487] hover:text-[#128487]"
        >
          Subscribe
        </a>
      </div>
    </article>
  );
};
