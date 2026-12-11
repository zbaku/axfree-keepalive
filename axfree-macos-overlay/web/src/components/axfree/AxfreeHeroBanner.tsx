import React from 'react';

interface AxfreeHeroBannerProps {
  baseUrl?: string;
  onCreateKey?: () => void;
  onOpenPlayground?: () => void;
}

export const AxfreeHeroBanner: React.FC<AxfreeHeroBannerProps> = ({
  baseUrl = 'https://axfree.onrender.com/v1',
  onCreateKey,
  onOpenPlayground,
}) => {
  const handleCopy = () => {
    navigator.clipboard?.writeText(baseUrl);
  };

  return (
    <section className="ax-mac-card relative min-h-[236px] p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
      <img
        src="/axfree/apple_hero.webp"
        alt="Axfree Optical Core"
        className="absolute inset-0 w-full h-full object-cover object-right pointer-events-none ax-sculpture-breathe"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#EEF0F4]/95 via-[#EEF0F4]/76 to-transparent pointer-events-none" />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/85 border border-black/[0.06] text-xs font-medium text-[#1D1D1F] shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#28CD41]" />
          <span>Axfree Gateway · 运行正常</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="px-3.5 py-1.5 rounded-full bg-white/80 hover:bg-white border border-black/[0.08] text-xs font-mono text-[#6E6E73] transition shadow-sm"
        >
          {baseUrl}
        </button>
      </div>

      <div className="relative z-10 max-w-xl my-4">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F]">
          Axfree Gateway
        </h1>
        <p className="text-sm text-[#6E6E73] mt-2 leading-relaxed">
          精工灰银光学玻璃架构，完整承接 New API 全量能力，一套统一接口低延迟调度主流大模型。
        </p>
      </div>

      <div className="relative z-10 flex flex-wrap items-center gap-2.5">
        {onCreateKey && (
          <button
            type="button"
            onClick={onCreateKey}
            className="px-5 py-2.5 rounded-full bg-[#1D1D1F] hover:bg-[#2C2C2E] text-white text-xs font-medium transition shadow-md"
          >
            + 创建 API 密钥
          </button>
        )}
        {onOpenPlayground && (
          <button
            type="button"
            onClick={onOpenPlayground}
            className="px-4 py-2.5 rounded-full bg-white/85 hover:bg-white border border-black/[0.08] text-[#1D1D1F] text-xs font-medium transition shadow-sm"
          >
            打开游乐场
          </button>
        )}
      </div>
    </section>
  );
};
