import React from 'react';

interface AxfreeTitaniumCardProps {
  balanceText: string;
  username?: string;
  group?: string;
  onOpenWallet?: () => void;
}

export const AxfreeTitaniumCard: React.FC<AxfreeTitaniumCardProps> = ({
  balanceText,
  username = 'Root User',
  group = 'DEFAULT',
  onOpenWallet,
}) => {
  return (
    <div className="ax-mac-card ax-titanium-sheen p-6 min-h-[220px] flex flex-col justify-between relative overflow-hidden">
      <img
        src="/axfree/apple_card.webp"
        alt="Axfree Titanium Card"
        className="absolute inset-0 w-full h-full object-cover object-right pointer-events-none"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#EFEFF2]/95 via-[#EFEFF2]/75 to-transparent pointer-events-none" />

      <div className="relative z-10 flex items-center justify-between">
        <span className="text-xs font-semibold tracking-wider uppercase text-[#6E6E73]">
          Axfree Titanium
        </span>
        <span className="px-2.5 py-0.5 rounded-full bg-white/85 border border-black/[0.06] text-[11px] font-semibold text-[#1D1D1F]">
          {group}
        </span>
      </div>

      <div className="relative z-10 my-3">
        <div className="text-xs text-[#86868B]">账户可用余额</div>
        <div className="text-4xl font-bold tracking-tight tabular-nums text-[#1D1D1F] mt-0.5">
          {balanceText}
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between pt-3 border-t border-black/[0.06]">
        <span className="text-[11px] font-mono text-[#86868B]">{username}</span>
        {onOpenWallet && (
          <button
            type="button"
            onClick={onOpenWallet}
            className="px-3.5 py-1.5 rounded-full bg-[#1D1D1F] text-white text-xs font-medium hover:bg-[#2C2C2E] transition"
          >
            前往钱包
          </button>
        )}
      </div>
    </div>
  );
};
