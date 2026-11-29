import { useState } from 'react';
import type { DailyForecastItem } from '../types/weather';

interface WeatherChartsProps {
  daily: DailyForecastItem[];
}

export function WeatherCharts({ daily }: WeatherChartsProps) {
  const [hoveredTempIndex, setHoveredTempIndex] = useState<number | null>(null);
  const [hoveredRainIndex, setHoveredRainIndex] = useState<number | null>(null);

  if (daily.length === 0) return null;

  // Temperature chart geometry
  const width = 560;
  const height = 230;
  const padLeft = 44;
  const padRight = 20;
  const padTop = 22;
  const padBottom = 38;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const allTemps = daily.flatMap((d) => [d.tempMax, d.tempMin]);
  const rawMin = Math.min(...allTemps);
  const rawMax = Math.max(...allTemps);
  const minVal = Math.floor((rawMin - 2) / 2) * 2;
  const maxVal = Math.ceil((rawMax + 2) / 2) * 2;
  const tempRange = Math.max(maxVal - minVal, 4);

  const getX = (index: number) =>
    daily.length === 1
      ? padLeft + plotW / 2
      : padLeft + (index / (daily.length - 1)) * plotW;

  const getTempY = (val: number) =>
    padTop + ((maxVal - val) / tempRange) * plotH;

  const maxPoints = daily.map((d, i) => `${getX(i)},${getTempY(d.tempMax)}`).join(' ');
  const minPoints = daily.map((d, i) => `${getX(i)},${getTempY(d.tempMin)}`).join(' ');

  const areaPolygon = [
    ...daily.map((d, i) => `${getX(i)},${getTempY(d.tempMax)}`),
    ...daily
      .slice()
      .reverse()
      .map((d, revIdx) => {
        const origIdx = daily.length - 1 - revIdx;
        return `${getX(origIdx)},${getTempY(d.tempMin)}`;
      }),
  ].join(' ');

  const tempTicks = 4;
  const yTickValues = Array.from({ length: tempTicks + 1 }, (_, i) =>
    Math.round(minVal + (tempRange * i) / tempTicks)
  );

  // Precipitation bar chart geometry
  const barSlotWidth = plotW / daily.length;
  const barWidth = Math.min(34, barSlotWidth * 0.56);
  const getRainX = (index: number) =>
    padLeft + barSlotWidth * index + barSlotWidth / 2;
  const getRainY = (prob: number) =>
    padTop + ((100 - Math.min(100, Math.max(0, prob))) / 100) * plotH;

  const activeTempDay =
    hoveredTempIndex !== null ? daily[hoveredTempIndex] : daily[0];
  const activeRainDay =
    hoveredRainIndex !== null ? daily[hoveredRainIndex] : daily[0];

  return (
    <section aria-labelledby="weather-charts-heading">
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h2
          id="weather-charts-heading"
          className="text-lg font-semibold tracking-tight text-slate-900 sm:text-xl"
        >
          Weather Charts
        </h2>
        <p className="text-xs text-slate-500">
          Hover or tap a day to inspect exact values
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Temperature Trend Chart */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Seven-Day Temperature Trend
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                {activeTempDay.dayName} ({activeTempDay.formattedDate}): High{' '}
                <span className="font-semibold text-amber-700">
                  {activeTempDay.tempMax.toFixed(1)}°C
                </span>
                <span aria-hidden="true"> · </span>
                Low{' '}
                <span className="font-semibold text-sky-700">
                  {activeTempDay.tempMin.toFixed(1)}°C
                </span>
              </p>
            </div>

            <div className="flex items-center gap-4 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="h-2.5 w-2.5 rounded-xs bg-amber-500"
                  aria-hidden="true"
                />
                Max °C
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="h-2.5 w-2.5 rounded-xs bg-sky-600"
                  aria-hidden="true"
                />
                Min °C
              </span>
            </div>
          </div>

          <div className="w-full overflow-hidden">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="h-auto w-full select-none"
              role="img"
              aria-label="Seven-day maximum and minimum temperature trend chart in degrees Celsius"
              onMouseLeave={() => setHoveredTempIndex(null)}
            >
              <title>Seven-Day Temperature Trend (°C)</title>

              {yTickValues.map((val) => {
                const y = getTempY(val);
                return (
                  <g key={val}>
                    <line
                      x1={padLeft}
                      x2={width - padRight}
                      y1={y}
                      y2={y}
                      stroke="#e2e8f0"
                      strokeDasharray="3 3"
                      strokeWidth="1"
                    />
                    <text
                      x={padLeft - 8}
                      y={y + 4}
                      textAnchor="end"
                      className="fill-slate-500 font-mono text-[11px]"
                    >
                      {val}°
                    </text>
                  </g>
                );
              })}

              {/* Shaded range band between max and min */}
              <polygon
                points={areaPolygon}
                fill="rgba(2, 132, 199, 0.08)"
              />

              {/* Max temperature line */}
              <polyline
                fill="none"
                stroke="#d97706"
                strokeWidth="2.5"
                strokeLinejoin="round"
                strokeLinecap="round"
                points={maxPoints}
              />

              {/* Min temperature line */}
              <polyline
                fill="none"
                stroke="#0284c7"
                strokeWidth="2.5"
                strokeLinejoin="round"
                strokeLinecap="round"
                points={minPoints}
              />

              {daily.map((day, i) => {
                const cx = getX(i);
                const cyMax = getTempY(day.tempMax);
                const cyMin = getTempY(day.tempMin);
                const isActive = hoveredTempIndex === i;

                return (
                  <g
                    key={day.date}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredTempIndex(i)}
                    onClick={() => setHoveredTempIndex(i)}
                  >
                    {isActive ? (
                      <line
                        x1={cx}
                        x2={cx}
                        y1={padTop}
                        y2={padTop + plotH}
                        stroke="#cbd5e1"
                        strokeWidth="1"
                      />
                    ) : null}

                    <circle
                      cx={cx}
                      cy={cyMax}
                      r={isActive ? 5 : 3.5}
                      fill="#ffffff"
                      stroke="#d97706"
                      strokeWidth="2.2"
                    />
                    <circle
                      cx={cx}
                      cy={cyMin}
                      r={isActive ? 5 : 3.5}
                      fill="#ffffff"
                      stroke="#0284c7"
                      strokeWidth="2.2"
                    />

                    <text
                      x={cx}
                      y={cyMax - 9}
                      textAnchor="middle"
                      className="fill-slate-700 font-mono text-[10px] font-medium"
                    >
                      {Math.round(day.tempMax)}°
                    </text>

                    <text
                      x={cx}
                      y={height - 12}
                      textAnchor="middle"
                      className={`text-[11px] ${
                        isActive
                          ? 'fill-slate-900 font-semibold'
                          : 'fill-slate-500'
                      }`}
                    >
                      {day.shortDay}
                    </text>

                    {/* Invisible wider hit target */}
                    <rect
                      x={cx - 28}
                      y={padTop}
                      width={56}
                      height={plotH + padBottom}
                      fill="transparent"
                    />
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Precipitation Probability Chart */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Precipitation Probability
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                {activeRainDay.dayName} ({activeRainDay.formattedDate}):{' '}
                <span className="font-semibold text-sky-700">
                  {activeRainDay.precipitationProbability}% chance of rain
                </span>
              </p>
            </div>

            <span className="text-xs text-slate-500 font-mono">0–100%</span>
          </div>

          <div className="w-full overflow-hidden">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="h-auto w-full select-none"
              role="img"
              aria-label="Seven-day precipitation probability percentage bar chart"
              onMouseLeave={() => setHoveredRainIndex(null)}
            >
              <title>Seven-Day Precipitation Probability (%)</title>

              {[0, 25, 50, 75, 100].map((pct) => {
                const y = getRainY(pct);
                return (
                  <g key={pct}>
                    <line
                      x1={padLeft}
                      x2={width - padRight}
                      y1={y}
                      y2={y}
                      stroke="#e2e8f0"
                      strokeDasharray={pct === 0 ? undefined : '3 3'}
                      strokeWidth="1"
                    />
                    <text
                      x={padLeft - 8}
                      y={y + 4}
                      textAnchor="end"
                      className="fill-slate-500 font-mono text-[11px]"
                    >
                      {pct}%
                    </text>
                  </g>
                );
              })}

              {daily.map((day, i) => {
                const cx = getRainX(i);
                const prob = day.precipitationProbability;
                const barTop = getRainY(prob);
                const baseY = padTop + plotH;
                const barH = Math.max(baseY - barTop, prob > 0 ? 3 : 2);
                const isActive = hoveredRainIndex === i;

                return (
                  <g
                    key={day.date}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredRainIndex(i)}
                    onClick={() => setHoveredRainIndex(i)}
                  >
                    <rect
                      x={cx - barWidth / 2}
                      y={prob > 0 ? barTop : baseY - 2}
                      width={barWidth}
                      height={barH}
                      rx={4}
                      fill={
                        prob === 0
                          ? '#cbd5e1'
                          : isActive
                            ? '#0369a1'
                            : prob >= 50
                              ? '#0284c7'
                              : '#38bdf8'
                      }
                    />

                    <text
                      x={cx}
                      y={(prob > 0 ? barTop : baseY - 2) - 6}
                      textAnchor="middle"
                      className={`font-mono text-[10px] ${
                        isActive
                          ? 'fill-slate-900 font-semibold'
                          : 'fill-slate-600'
                      }`}
                    >
                      {prob}%
                    </text>

                    <text
                      x={cx}
                      y={height - 12}
                      textAnchor="middle"
                      className={`text-[11px] ${
                        isActive
                          ? 'fill-slate-900 font-semibold'
                          : 'fill-slate-500'
                      }`}
                    >
                      {day.shortDay}
                    </text>

                    <rect
                      x={cx - barSlotWidth / 2}
                      y={padTop}
                      width={barSlotWidth}
                      height={plotH + padBottom}
                      fill="transparent"
                    />
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
