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
      className={`flex h-full flex-col rounded-lg border p-6 shadow-sm transition-colors ${
        isPrimary
          ? 'border-2 border-[#087F8C] bg-[#0B1528]'
          : 'border-[#263754] bg-[#0B1528] hover:border-[#087F8C]/50'
      }`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border ${
            isPrimary
              ? 'border-[#CBD5E1] bg-[#F8FAFC] p-1.5 shadow-sm'
              : 'border-[#263754] bg-[#13233F] shadow-sm'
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
            <span className="font-display text-lg text-[#087F8C]">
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
            <h3 className="font-display text-xl text-[#F8FAFC]">{channel.name}</h3>
            {isPrimary && (
              <span className="rounded-sm bg-[#087F8C]/20 px-2 py-0.5 font-label text-[10px] font-semibold uppercase tracking-[0.08em] text-[#79D4E2]">
                Main
              </span>
            )}
          </div>
          <p className="mt-0.5 font-sans text-sm text-[#79D4E2]">{channel.handle}</p>
        </div>
      </div>

      <p className="mt-4 font-sans text-sm leading-relaxed text-[#D8E3F6]">{channel.description}</p>

      <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
        <a
          href={channel.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 font-label text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors ${
            isPrimary
              ? 'bg-[#C81E3A] text-white hover:bg-[#D92D45]'
              : 'bg-[#13233F] border border-[#263754] text-white hover:border-[#79D4E2]'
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
          className="inline-flex items-center rounded-full border border-[#263754] bg-transparent px-3.5 py-2.5 font-label text-[11px] font-semibold uppercase tracking-[0.06em] text-[#F8FAFC] transition-colors hover:border-[#087F8C] hover:text-[#79D4E2]"
        >
          Subscribe
        </a>
      </div>
    </article>
  );
};
