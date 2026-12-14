import { useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { MICRO_AGGREGATE_BENCHMARK } from '../../data/companyDossier';
import { formatIdr } from '../../data/content';

type CurveMode = 'supply-demand' | 'revenue-cost';

const CHART_W = 680;
const CHART_H = 310;
const PAD_L = 74;
const PAD_R = 26;
const PAD_T = 24;
const PAD_B = 46;
const PLOT_W = CHART_W - PAD_L - PAD_R;
const PLOT_H = CHART_H - PAD_T - PAD_B;

const Q_MIN = 900;
const Q_MAX = 4300;
const P_AXIS_MIN = 100000;
const P_AXIS_MAX = 330000;

const VAL_AXIS_MIN = -80_000_000;
const VAL_AXIS_MAX = 560_000_000;

function calcDemand(price: number): number {
  const { avgBasePrice, baseDemand, demandElasticity } = MICRO_AGGREGATE_BENCHMARK;
  return Math.round(baseDemand * Math.pow(price / avgBasePrice, demandElasticity));
}

function calcSupply(price: number): number {
  const { avgBasePrice, baseDemand, supplyElasticity } = MICRO_AGGREGATE_BENCHMARK;
  return Math.round(baseDemand * Math.pow(price / avgBasePrice, supplyElasticity));
}

export function MicroModule() {
  const {
    productCount,
    avgBasePrice,
    minSimPrice,
    maxSimPrice,
    baseDemand,
    unitVariableCost,
    fixedCostMonthly,
    demandElasticity,
    supplyElasticity,
  } = MICRO_AGGREGATE_BENCHMARK;

  const [simPrice, setSimPrice] = useState(avgBasePrice);
  const [curveMode, setCurveMode] = useState<CurveMode>('supply-demand');
  const [isDraggingChart, setIsDraggingChart] = useState(false);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const priceChangePct = ((simPrice - avgBasePrice) / avgBasePrice) * 100;
  const projectedDemand = calcDemand(simPrice);
  const projectedSupply = calcSupply(simPrice);
  const marketGap = projectedSupply - projectedDemand;
  const projectedRevenue = simPrice * projectedDemand;
  const projectedTotalCost = fixedCostMonthly + unitVariableCost * projectedDemand;
  const unitMargin = simPrice - unitVariableCost;
  const projectedProfit = projectedRevenue - projectedTotalCost;
  const bepUnits = unitMargin > 0 ? Math.ceil(fixedCostMonthly / unitMargin) : 0;

  const quickScenarios = useMemo(
    () => [
      {
        label: 'Turun -20%',
        price: Math.round((avgBasePrice * 0.8) / 1000) * 1000,
      },
      {
        label: 'Turun -10%',
        price: Math.round((avgBasePrice * 0.9) / 1000) * 1000,
      },
      {
        label: 'Rata-Rata (0%)',
        price: avgBasePrice,
      },
      {
        label: 'Naik +10%',
        price: Math.round((avgBasePrice * 1.1) / 1000) * 1000,
      },
      {
        label: 'Naik +25%',
        price: Math.round((avgBasePrice * 1.25) / 1000) * 1000,
      },
    ],
    [avgBasePrice]
  );

  // Coordinate mappers for Supply & Demand chart
  const xFromQ = (q: number) => PAD_L + ((q - Q_MIN) / (Q_MAX - Q_MIN)) * PLOT_W;
  const yFromP = (p: number) =>
    PAD_T + ((P_AXIS_MAX - p) / (P_AXIS_MAX - P_AXIS_MIN)) * PLOT_H;

  // Coordinate mappers for Revenue / Cost / Profit chart
  const xFromP = (p: number) =>
    PAD_L + ((p - minSimPrice) / (maxSimPrice - minSimPrice)) * PLOT_W;
  const yFromVal = (val: number) =>
    PAD_T + ((VAL_AXIS_MAX - val) / (VAL_AXIS_MAX - VAL_AXIS_MIN)) * PLOT_H;

  const { demandPath, supplyPath, trPath, tcPath, profitPath } = useMemo(() => {
    const steps = 42;
    const dPoints: string[] = [];
    const sPoints: string[] = [];
    const trPts: string[] = [];
    const tcPts: string[] = [];
    const profPts: string[] = [];

    for (let i = 0; i <= steps; i++) {
      const p = minSimPrice + ((maxSimPrice - minSimPrice) * i) / steps;
      const qd = calcDemand(p);
      const qs = calcSupply(p);
      const tr = p * qd;
      const tc = fixedCostMonthly + unitVariableCost * qd;
      const prof = tr - tc;

      dPoints.push(`${i === 0 ? 'M' : 'L'} ${xFromQ(qd).toFixed(1)} ${yFromP(p).toFixed(1)}`);
      sPoints.push(`${i === 0 ? 'M' : 'L'} ${xFromQ(qs).toFixed(1)} ${yFromP(p).toFixed(1)}`);
      trPts.push(`${i === 0 ? 'M' : 'L'} ${xFromP(p).toFixed(1)} ${yFromVal(tr).toFixed(1)}`);
      tcPts.push(`${i === 0 ? 'M' : 'L'} ${xFromP(p).toFixed(1)} ${yFromVal(tc).toFixed(1)}`);
      profPts.push(
        `${i === 0 ? 'M' : 'L'} ${xFromP(p).toFixed(1)} ${yFromVal(prof).toFixed(1)}`
      );
    }

    return {
      demandPath: dPoints.join(' '),
      supplyPath: sPoints.join(' '),
      trPath: trPts.join(' '),
      tcPath: tcPts.join(' '),
      profitPath: profPts.join(' '),
    };
  }, [minSimPrice, maxSimPrice, fixedCostMonthly, unitVariableCost]);

  const updatePriceFromPointer = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const scaleX = CHART_W / rect.width;
    const scaleY = CHART_H / rect.height;

    let rawPrice: number;
    if (curveMode === 'supply-demand') {
      const svgY = (clientY - rect.top) * scaleY;
      const ratio = (PAD_T + PLOT_H - svgY) / PLOT_H;
      const clampedRatio = Math.max(0, Math.min(1, ratio));
      rawPrice = P_AXIS_MIN + clampedRatio * (P_AXIS_MAX - P_AXIS_MIN);
    } else {
      const svgX = (clientX - rect.left) * scaleX;
      const ratio = (svgX - PAD_L) / PLOT_W;
      const clampedRatio = Math.max(0, Math.min(1, ratio));
      rawPrice = minSimPrice + clampedRatio * (maxSimPrice - minSimPrice);
    }

    const snapped = Math.round(rawPrice / 1000) * 1000;
    const bounded = Math.max(minSimPrice, Math.min(maxSimPrice, snapped));
    setSimPrice(bounded);
  };

  const eqX = xFromQ(baseDemand);
  const eqY = yFromP(avgBasePrice);
  const activeQdX = xFromQ(projectedDemand);
  const activeQsX = xFromQ(projectedSupply);
  const activePY = yFromP(simPrice);

  const activePriceX = xFromP(simPrice);
  const activeTrY = yFromVal(projectedRevenue);
  const activeTcY = yFromVal(projectedTotalCost);
  const activeProfY = yFromVal(projectedProfit);
  const zeroValY = yFromVal(0);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-5 rounded-xl bg-[#F9F8F4] border border-[#E2DDD0]">
          <h3 className="font-display text-lg font-semibold text-[#1E201D] mb-2">
            1. Analisis Permintaan &amp; Penawaran Agregat
          </h3>
          <p className="text-sm text-[#5C5E58] leading-relaxed">
            Berdasarkan seluruh <strong>{productCount} SKU</strong> di katalog (dari kaos
            Rp 75rb hingga sepatu Rp 399rb), titik keseimbangan rata-rata berada pada{' '}
            <strong>{formatIdr(avgBasePrice)}/unit</strong> dengan kapasitas pasokan{' '}
            <strong>{baseDemand.toLocaleString('id-ID')} unit/bulan</strong> dari 3 mitra
            bengkel &amp; konveksi UMKM.
          </p>
        </div>
        <div className="p-5 rounded-xl bg-[#F9F8F4] border border-[#E2DDD0]">
          <h3 className="font-display text-lg font-semibold text-[#1E201D] mb-2">
            2. Identifikasi Struktur Pasar
          </h3>
          <p className="text-sm text-[#5C5E58] leading-relaxed">
            ERKAJA ReStep beroperasi pada pasar{' '}
            <strong className="text-[#1E201D]">Persaingan Monopolistik</strong>:
            terdapat banyak produsen fesyen &amp; alas kaki lokal, hambatan masuk relatif
            rendah, namun setiap merek memiliki diferensiasi kuat pada material daur ulang
            terverifikasi dan desain minimalis terpadu.
          </p>
        </div>
      </div>

      {/* Interactive Aggregate Curve & Elasticity Simulator */}
      <div className="p-6 rounded-xl bg-[#2D3926] text-[#F9F8F4] space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#C7D2BE]">
              3. Simulasi Grafik Kurva &amp; Elastisitas Harga Rata-Rata ({productCount} Produk)
            </p>
            <h3 className="font-display text-xl font-semibold text-[#F9F8F4] mt-0.5">
              Uji Sensitivitas Harga Keseluruhan Katalog terhadap Kurva &amp; Laba
            </h3>
            <p className="text-xs text-[#D7DEC9] mt-1">
              Basis rata-rata portofolio: Harga Dasar {formatIdr(avgBasePrice)} · Ekuilibrium{' '}
              {baseDemand.toLocaleString('id-ID')} unit/bln · Ed = {demandElasticity}
            </p>
          </div>

          {/* Chart View Switch */}
          <div
            role="tablist"
            aria-label="Mode Grafik Kurva Ekonomi Mikro"
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#232D1E] border border-[#425238] self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={curveMode === 'supply-demand'}
              onClick={() => setCurveMode('supply-demand')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                curveMode === 'supply-demand'
                  ? 'bg-[#EAE4D7] text-[#1E201D] font-semibold'
                  : 'text-[#D7DEC9] hover:text-[#F9F8F4]'
              }`}
            >
              Kurva Permintaan &amp; Penawaran
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={curveMode === 'revenue-cost'}
              onClick={() => setCurveMode('revenue-cost')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                curveMode === 'revenue-cost'
                  ? 'bg-[#EAE4D7] text-[#1E201D] font-semibold'
                  : 'text-[#D7DEC9] hover:text-[#F9F8F4]'
              }`}
            >
              Kurva Pendapatan &amp; Biaya (TR/TC)
            </button>
          </div>
        </div>

        {/* Interactive SVG Curve Canvas */}
        <div className="rounded-xl bg-[#232D1E] border border-[#425238] p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-4">
              {curveMode === 'supply-demand' ? (
                <>
                  <span className="inline-flex items-center gap-2 text-[#EAE4D7]">
                    <span className="w-4 h-0.5 bg-[#EAE4D7]" aria-hidden="true" />
                    <span>Kurva Permintaan (D)</span>
                  </span>
                  <span className="inline-flex items-center gap-2 text-[#9FD394]">
                    <span
                      className="w-4 h-0.5 border-t-2 border-dashed border-[#9FD394]"
                      aria-hidden="true"
                    />
                    <span>Kurva Penawaran (S)</span>
                  </span>
                  <span className="inline-flex items-center gap-2 text-[#F4B860]">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F4B860]" aria-hidden="true" />
                    <span>Harga Uji Aktif</span>
                  </span>
                </>
              ) : (
                <>
                  <span className="inline-flex items-center gap-2 text-[#EAE4D7]">
                    <span className="w-4 h-0.5 bg-[#EAE4D7]" aria-hidden="true" />
                    <span>Pendapatan Total (TR)</span>
                  </span>
                  <span className="inline-flex items-center gap-2 text-[#9FD394]">
                    <span
                      className="w-4 h-0.5 border-t-2 border-dashed border-[#9FD394]"
                      aria-hidden="true"
                    />
                    <span>Biaya Total (TC)</span>
                  </span>
                  <span className="inline-flex items-center gap-2 text-[#F4B860]">
                    <span className="w-4 h-0.5 bg-[#F4B860]" aria-hidden="true" />
                    <span>Laba Bersih (TR − TC)</span>
                  </span>
                </>
              )}
            </div>

            <span className="text-[11px] text-[#C7D2BE]">
              Klik atau geser langsung pada grafik untuk mengubah harga
            </span>
          </div>

          <svg
            ref={svgRef}
            viewBox={`0 0 ${CHART_W} ${CHART_H}`}
            role="img"
            aria-label={
              curveMode === 'supply-demand'
                ? 'Grafik kurva permintaan dan penawaran rata-rata seluruh produk'
                : 'Grafik kurva pendapatan total, biaya total, dan laba rata-rata seluruh produk'
            }
            onPointerDown={(e) => {
              setIsDraggingChart(true);
              updatePriceFromPointer(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (isDraggingChart) {
                updatePriceFromPointer(e.clientX, e.clientY);
              }
            }}
            onPointerUp={() => setIsDraggingChart(false)}
            onPointerLeave={() => setIsDraggingChart(false)}
            className="w-full h-auto select-none cursor-crosshair touch-none"
          >
            {/* Background Plot Area */}
            <rect
              x={PAD_L}
              y={PAD_T}
              width={PLOT_W}
              height={PLOT_H}
              fill="#1C2418"
              rx={6}
            />

            {curveMode === 'supply-demand' ? (
              <>
                {/* Horizontal Price Gridlines */}
                {[120000, 160000, 200000, 240000, 280000, 320000].map((pTick) => {
                  const y = yFromP(pTick);
                  return (
                    <g key={pTick}>
                      <line
                        x1={PAD_L}
                        y1={y}
                        x2={PAD_L + PLOT_W}
                        y2={y}
                        stroke="#33412B"
                        strokeDasharray="3 4"
                      />
                      <text
                        x={PAD_L - 8}
                        y={y + 4}
                        textAnchor="end"
                        fill="#C7D2BE"
                        fontSize="11"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {pTick / 1000}rb
                      </text>
                    </g>
                  );
                })}

                {/* Vertical Quantity Gridlines */}
                {[1000, 1500, 2000, 2500, 3000, 3500, 4000].map((qTick) => {
                  const x = xFromQ(qTick);
                  return (
                    <g key={qTick}>
                      <line
                        x1={x}
                        y1={PAD_T}
                        x2={x}
                        y2={PAD_T + PLOT_H}
                        stroke="#33412B"
                        strokeDasharray="3 4"
                      />
                      <text
                        x={x}
                        y={PAD_T + PLOT_H + 18}
                        textAnchor="middle"
                        fill="#C7D2BE"
                        fontSize="11"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {qTick.toLocaleString('id-ID')}
                      </text>
                    </g>
                  );
                })}

                {/* Axis Titles */}
                <text
                  x={18}
                  y={PAD_T + PLOT_H / 2}
                  textAnchor="middle"
                  fill="#D7DEC9"
                  fontSize="11"
                  transform={`rotate(-90 18 ${PAD_T + PLOT_H / 2})`}
                >
                  Harga Rata-Rata (Rp)
                </text>
                <text
                  x={PAD_L + PLOT_W / 2}
                  y={CHART_H - 8}
                  textAnchor="middle"
                  fill="#D7DEC9"
                  fontSize="11"
                >
                  Kuantitas Agregat (Unit / Bulan)
                </text>

                {/* Base Equilibrium Reference Lines */}
                <line
                  x1={eqX}
                  y1={eqY}
                  x2={eqX}
                  y2={PAD_T + PLOT_H}
                  stroke="#647A58"
                  strokeDasharray="2 3"
                />
                <line
                  x1={PAD_L}
                  y1={eqY}
                  x2={eqX}
                  y2={eqY}
                  stroke="#647A58"
                  strokeDasharray="2 3"
                />

                {/* Supply & Demand Curves */}
                <path
                  d={supplyPath}
                  fill="none"
                  stroke="#9FD394"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                />
                <path d={demandPath} fill="none" stroke="#EAE4D7" strokeWidth="2.75" />

                {/* Curve End Labels */}
                <text
                  x={xFromQ(calcDemand(minSimPrice)) - 6}
                  y={yFromP(minSimPrice) - 8}
                  textAnchor="end"
                  fill="#EAE4D7"
                  fontSize="11"
                  fontWeight="600"
                >
                  D (Ed = {demandElasticity})
                </text>
                <text
                  x={xFromQ(calcSupply(maxSimPrice)) - 6}
                  y={yFromP(maxSimPrice) + 14}
                  textAnchor="end"
                  fill="#9FD394"
                  fontSize="11"
                  fontWeight="600"
                >
                  S (Es = +{supplyElasticity})
                </text>

                {/* Equilibrium Dot */}
                <circle
                  cx={eqX}
                  cy={eqY}
                  r="4.5"
                  fill="#232D1E"
                  stroke="#D7DEC9"
                  strokeWidth="2"
                />
                <text
                  x={eqX + 8}
                  y={eqY - 8}
                  fill="#D7DEC9"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                >
                  E* (2.000, 198rb)
                </text>

                {/* Active Price Horizontal Line */}
                <line
                  x1={PAD_L}
                  y1={activePY}
                  x2={PAD_L + PLOT_W}
                  y2={activePY}
                  stroke="#F4B860"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />

                {/* Gap Highlight Between Qd and Qs */}
                {Math.abs(marketGap) > 25 && (
                  <>
                    <line
                      x1={activeQdX}
                      y1={activePY}
                      x2={activeQsX}
                      y2={activePY}
                      stroke="#F4B860"
                      strokeWidth="4"
                    />
                    <text
                      x={(activeQdX + activeQsX) / 2}
                      y={activePY > PAD_T + 30 ? activePY - 10 : activePY + 18}
                      textAnchor="middle"
                      fill="#F4B860"
                      fontSize="11"
                      fontWeight="600"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {marketGap > 0
                        ? `Surplus Penawaran +${marketGap.toLocaleString('id-ID')} unit`
                        : `Kelebihan Permintaan +${Math.abs(marketGap).toLocaleString('id-ID')} unit`}
                    </text>
                  </>
                )}

                {/* Vertical Drop Lines for Qd & Qs */}
                <line
                  x1={activeQdX}
                  y1={activePY}
                  x2={activeQdX}
                  y2={PAD_T + PLOT_H}
                  stroke="#EAE4D7"
                  strokeOpacity="0.45"
                  strokeDasharray="2 3"
                />
                <line
                  x1={activeQsX}
                  y1={activePY}
                  x2={activeQsX}
                  y2={PAD_T + PLOT_H}
                  stroke="#9FD394"
                  strokeOpacity="0.45"
                  strokeDasharray="2 3"
                />

                {/* Active Dots */}
                <circle
                  cx={activeQsX}
                  cy={activePY}
                  r="5.5"
                  fill="#9FD394"
                  stroke="#1C2418"
                  strokeWidth="2"
                />
                <circle
                  cx={activeQdX}
                  cy={activePY}
                  r="6"
                  fill="#F4B860"
                  stroke="#1C2418"
                  strokeWidth="2"
                />
              </>
            ) : (
              <>
                {/* Horizontal Value Gridlines (Juta Rp) */}
                {[0, 100_000_000, 200_000_000, 300_000_000, 400_000_000, 500_000_000].map(
                  (vTick) => {
                    const y = yFromVal(vTick);
                    return (
                      <g key={vTick}>
                        <line
                          x1={PAD_L}
                          y1={y}
                          x2={PAD_L + PLOT_W}
                          y2={y}
                          stroke={vTick === 0 ? '#7E9670' : '#33412B'}
                          strokeDasharray={vTick === 0 ? undefined : '3 4'}
                          strokeWidth={vTick === 0 ? 1.4 : 1}
                        />
                        <text
                          x={PAD_L - 8}
                          y={y + 4}
                          textAnchor="end"
                          fill="#C7D2BE"
                          fontSize="11"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {vTick / 1_000_000}jt
                        </text>
                      </g>
                    );
                  }
                )}

                {/* Vertical Price Gridlines */}
                {[120000, 160000, 198000, 240000, 280000, 320000].map((pTick) => {
                  const x = xFromP(pTick);
                  return (
                    <g key={pTick}>
                      <line
                        x1={x}
                        y1={PAD_T}
                        x2={x}
                        y2={PAD_T + PLOT_H}
                        stroke="#33412B"
                        strokeDasharray="3 4"
                      />
                      <text
                        x={x}
                        y={PAD_T + PLOT_H + 18}
                        textAnchor="middle"
                        fill={pTick === avgBasePrice ? '#F4B860' : '#C7D2BE'}
                        fontSize="11"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {pTick / 1000}rb
                      </text>
                    </g>
                  );
                })}

                {/* Axis Titles */}
                <text
                  x={18}
                  y={PAD_T + PLOT_H / 2}
                  textAnchor="middle"
                  fill="#D7DEC9"
                  fontSize="11"
                  transform={`rotate(-90 18 ${PAD_T + PLOT_H / 2})`}
                >
                  Nilai Bulanan (Juta Rp)
                </text>
                <text
                  x={PAD_L + PLOT_W / 2}
                  y={CHART_H - 8}
                  textAnchor="middle"
                  fill="#D7DEC9"
                  fontSize="11"
                >
                  Harga Jual Rata-Rata Keseluruhan Produk (Rp)
                </text>

                {/* Break-Even Zero Line Label */}
                <text
                  x={PAD_L + PLOT_W - 6}
                  y={zeroValY - 6}
                  textAnchor="end"
                  fill="#9CB293"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Garis Impas (Laba = Rp 0)
                </text>

                {/* TR, TC & Profit Curves */}
                <path
                  d={tcPath}
                  fill="none"
                  stroke="#9FD394"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                />
                <path d={trPath} fill="none" stroke="#EAE4D7" strokeWidth="2.75" />
                <path d={profitPath} fill="none" stroke="#F4B860" strokeWidth="2.5" />

                {/* Active Price Vertical Crosshair */}
                <line
                  x1={activePriceX}
                  y1={PAD_T}
                  x2={activePriceX}
                  y2={PAD_T + PLOT_H}
                  stroke="#F4B860"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />

                {/* Active Dots */}
                <circle
                  cx={activePriceX}
                  cy={activeTrY}
                  r="5.5"
                  fill="#EAE4D7"
                  stroke="#1C2418"
                  strokeWidth="2"
                />
                <circle
                  cx={activePriceX}
                  cy={activeTcY}
                  r="5.5"
                  fill="#9FD394"
                  stroke="#1C2418"
                  strokeWidth="2"
                />
                <circle
                  cx={activePriceX}
                  cy={activeProfY}
                  r="6"
                  fill="#F4B860"
                  stroke="#1C2418"
                  strokeWidth="2"
                />
              </>
            )}
          </svg>
        </div>

        {/* Scenario Buttons + Range Slider */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {quickScenarios.map((sc) => {
                const isActive = simPrice === sc.price;
                return (
                  <button
                    key={sc.label}
                    type="button"
                    onClick={() => setSimPrice(sc.price)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#EAE4D7] text-[#1E201D] font-semibold'
                        : 'bg-[#3A4931] text-[#D7DEC9] hover:bg-[#495B3E]'
                    }`}
                  >
                    {sc.label}
                  </button>
                );
              })}
            </div>

            {simPrice !== avgBasePrice && (
              <button
                type="button"
                onClick={() => setSimPrice(avgBasePrice)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-transparent border border-[#526547] text-[#D7DEC9] hover:border-[#EAE4D7] hover:text-[#F9F8F4] transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Reset Rata-Rata</span>
              </button>
            )}
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
              <label htmlFor="micro-avg-price-slider" className="text-[#D7DEC9]">
                Geser Harga Rata-Rata Katalog (Rp 110rb – Rp 320rb)
              </label>
              <span className="font-mono font-semibold tabular-nums text-[#F9F8F4]">
                {formatIdr(simPrice)} ({priceChangePct >= 0 ? '+' : ''}
                {priceChangePct.toFixed(1)}%)
              </span>
            </div>
            <input
              id="micro-avg-price-slider"
              type="range"
              min={minSimPrice}
              max={maxSimPrice}
              step={1000}
              value={simPrice}
              onChange={(e) => setSimPrice(Number(e.target.value))}
              className="w-full accent-[#EAE4D7] cursor-pointer"
            />
          </div>
        </div>

        {/* 4 Live Output Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-3.5 rounded-lg bg-[#232D1E] border border-[#425238]">
            <p className="text-[11px] text-[#C7D2BE]">Elastisitas Rata-Rata (Ed)</p>
            <p className="font-mono text-lg font-semibold tabular-nums mt-1">
              {demandElasticity}
            </p>
            <p className="text-[11px] text-[#D7DEC9]">Elastis (|Ed| &gt; 1)</p>
          </div>
          <div className="p-3.5 rounded-lg bg-[#232D1E] border border-[#425238]">
            <p className="text-[11px] text-[#C7D2BE]">Permintaan vs Penawaran</p>
            <p className="font-mono text-lg font-semibold tabular-nums mt-1">
              {projectedDemand.toLocaleString('id-ID')} Unit
            </p>
            <p className="text-[11px] text-[#D7DEC9] tabular-nums">
              Penawaran: {projectedSupply.toLocaleString('id-ID')} · BEP:{' '}
              {bepUnits > 0 ? `${bepUnits.toLocaleString('id-ID')} unit` : 'Belum impas'}
            </p>
          </div>
          <div className="p-3.5 rounded-lg bg-[#232D1E] border border-[#425238]">
            <p className="text-[11px] text-[#C7D2BE]">Estimasi Pendapatan (TR)</p>
            <p className="font-mono text-lg font-semibold tabular-nums mt-1">
              {formatIdr(projectedRevenue)}
            </p>
            <p className="text-[11px] text-[#D7DEC9] tabular-nums">
              Margin/unit: {formatIdr(unitMargin)}
            </p>
          </div>
          <div className="p-3.5 rounded-lg bg-[#232D1E] border border-[#425238]">
            <p className="text-[11px] text-[#C7D2BE]">Laba Bersih Bulanan</p>
            <p
              className={`font-mono text-lg font-semibold tabular-nums mt-1 ${
                projectedProfit < 0 ? 'text-[#F4B860]' : 'text-[#F9F8F4]'
              }`}
            >
              {formatIdr(projectedProfit)}
            </p>
            <p className="text-[11px] text-[#D7DEC9] tabular-nums">
              Biaya Tetap: Rp 33,6 jt/bln
            </p>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-[#EFECE3]">
        <h3 className="font-display text-lg font-semibold text-[#1E201D] mb-2">
          4. Analisis Biaya dan Manfaat (Cost-Benefit Analysis)
        </h3>
        <p className="text-sm text-[#5C5E58] leading-relaxed">
          <strong>Biaya Ekonomi:</strong> Biaya tetap bulanan gabungan (sewa bengkel
          &amp; gudang, manajemen, pemasaran digital) sebesar Rp 33.600.000 dengan biaya
          variabel rata-rata keseluruhan katalog sebesar{' '}
          <strong>{formatIdr(unitVariableCost)}/unit</strong> (melintasi rentang produk Rp
          48.000–Rp 205.000 per item untuk material rPET, eco-rayon, katun organik, sol
          karet reklamasi, dan upah pengrajin &amp; penjahit).{' '}
          <strong>Manfaat Ekonomi &amp; Sosial:</strong> Rasio B/C (Benefit-Cost Ratio)
          proyeksi mencapai <strong>1,38</strong> secara finansial dan meningkat hingga{' '}
          <strong>1,62</strong> jika memperhitungkan eksternalitas positif pengurangan
          limbah plastik/tekstil serta peningkatan pendapatan pelaku UMKM.
        </p>
      </div>
    </div>
  );
}
