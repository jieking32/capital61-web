import React from 'react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0B0B0C] text-[#F5F5F0] flex flex-col justify-between px-6 py-12 selection:bg-[#C6A87C] selection:text-black">
      {/* 顶部品牌标识 */}
      <header className="max-w-5xl w-full mx-auto flex justify-between items-center border-b border-white/10 pb-6">
        <div className="text-xl tracking-[0.25em] font-semibold text-[#C6A87C]">
          CAPITAL 61
        </div>
        <div className="text-xs tracking-[0.2em] uppercase text-white/50">
          Perth, Western Australia
        </div>
      </header>

      {/* 核心主视觉 */}
      <main className="max-w-3xl w-full mx-auto my-auto py-16 text-center">
        <div className="inline-block px-4 py-1.5 mb-8 border border-[#C6A87C]/40 rounded-full text-xs tracking-[0.2em] uppercase text-[#C6A87C]">
          Website Upgrade in Progress
        </div>

        <h1 className="text-3xl sm:text-5xl font-light tracking-[0.12em] leading-tight mb-6 text-white">
          BUILDING VALUE.
          <span className="block mt-2 text-[#C6A87C] font-normal">
            CREATING PLACES.
          </span>
        </h1>

        <p className="text-sm sm:text-base text-white/60 max-w-xl mx-auto leading-relaxed mb-12 font-light">
          We are currently refining our digital experience to better serve your
          project finance, commercial lending, and residential mortgage needs.
          Our advisory team remains fully operational.
        </p>

        {/* 核心业务标签 */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto mb-14 text-xs tracking-[0.15em] uppercase text-white/80">
          <div className="py-4 px-3 border border-white/10 bg-white/[0.02]">
            Project Finance
          </div>
          <div className="py-4 px-3 border border-white/10 bg-white/[0.02]">
            Commercial Loans
          </div>
          <div className="py-4 px-3 border border-white/10 bg-white/[0.02]">
            Home Loans
          </div>
        </div>

        {/* 联系方式卡片（请根据需要修改邮箱或电话） */}
        <div className="inline-flex flex-col sm:flex-row items-center gap-6 px-8 py-5 border border-[#C6A87C]/30 bg-[#121214]">
          <div className="text-left">
            <div className="text-[11px] uppercase tracking-[0.15em] text-white/40 mb-1">
              Direct Enquiries
            </div>
            <a
              href="mailto:info@capital61.com.au"
              className="text-sm tracking-wider text-[#C6A87C] hover:underline"
            >
              info@capital61.com.au
            </a>
          </div>
          <div className="hidden sm:block w-px h-8 bg-white/10" />
          <div className="text-left">
            <div className="text-[11px] uppercase tracking-[0.15em] text-white/40 mb-1">
              Office Location
            </div>
            <div className="text-sm tracking-wider text-white/80">
              Churchlands, WA 6018
            </div>
          </div>
        </div>
      </main>

      {/* 底部版权栏 */}
      <footer className="max-w-5xl w-full mx-auto border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-white/40 gap-4">
        <div>© {new Date().getFullYear()} Capital 61. All rights reserved.</div>
        <div>Australian Credit & Finance Advisory</div>
      </footer>
    </div>
  );
}
