import { useId, useState } from 'react';
import { Area, CartesianGrid, ComposedChart, Legend, Line, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { InfoTip } from '../../../shared/components/InfoTip';
import { useTranslation } from '../../../shared/i18n';
import type { Units } from '../../../shared/units';
import type { ChargeSession, PowerSample } from '../../car/chargeSessions';
import { sessionEnergy } from '../chargeSessionStats';
import { getChartColors } from './chartColors';

type Display = { darkMode: boolean; units: Units };

function PowerCurve({ curve, averageKw, units, darkMode }: Display & { curve: PowerSample[]; averageKw: number | null }) {
  const { t } = useTranslation();
  const colors = getChartColors(darkMode);
  const data = curve.map(([seconds, kw, percent]) => ({ seconds, kw, percent }));
  const hasLevel = data.some(point => point.percent != null);
  return (
    <figure aria-label={t('battery.chargeCurve')}>
      <ResponsiveContainer width="100%" height={210}>
        <ComposedChart data={data} margin={{ top: 8, right: 6 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} />
          <XAxis type="number" dataKey="seconds" domain={[0, 'dataMax']} tickFormatter={units.elapsed} minTickGap={18} stroke={colors.axis} fontSize={11} />
          <YAxis width={34} stroke={colors.axis} fontSize={11} />
          {hasLevel && <YAxis yAxisId="level" orientation="right" domain={[0, 100]} unit="%" width={44} stroke={colors.axis} fontSize={11} />}
          <Tooltip
            {...colors.tooltip} labelFormatter={value => units.elapsed(Number(value))}
            formatter={(value, name, item) => item.dataKey === 'kw'
              ? [units.power(Number(value)), t('battery.chargePower')]
              : [units.percent(Number(value) / 100), t('battery.chargeLevel')]}
          />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Area type="linear" dataKey="kw" name={`${t('battery.chargePower')} (kW)`} stroke="#8b5cf6" fill="#8b5cf633" strokeWidth={2} isAnimationActive={false} />
          {averageKw != null && <ReferenceLine y={averageKw} stroke={colors.axis} strokeDasharray="5 5" />}
          {hasLevel && (
            <Line yAxisId="level" type="linear" dataKey="percent" name={`${t('battery.chargeLevel')} (%)`} stroke="#10b981" strokeWidth={2}
              dot={data.some(point => point.percent == null) ? { r: 2 } : false} isAnimationActive={false} />
          )}
        </ComposedChart>
      </ResponsiveContainer>
    </figure>
  );
}

/** Battery levels share a 100% scale. Power readings share the larger reported power. */
function SessionValues({ session, units, darkMode }: Display & { session: ChargeSession }) {
  const { t } = useTranslation();
  const { startPercent, endPercent, averageKw, peakKw, curve } = session;
  const maxKw = Math.max(averageKw ?? 0, peakKw ?? 0);
  const values = [
    startPercent != null && { label: t('battery.startLevel'), text: units.percent(startPercent / 100), width: startPercent, color: 'bg-emerald-500' },
    endPercent != null && { label: t('battery.endLevel'), text: units.percent(endPercent / 100), width: endPercent, color: 'bg-emerald-500' },
    averageKw != null && { label: t('battery.averagePower'), text: units.power(averageKw), width: maxKw ? averageKw / maxKw * 100 : 0, color: 'bg-violet-500' },
    peakKw != null && { label: t('battery.peakPower'), text: units.power(peakKw), width: maxKw ? peakKw / maxKw * 100 : 0, color: 'bg-violet-500' }
  ].filter(value => !!value);
  return (
    <>
      {values.length > 0 && (
        <dl aria-label={t('battery.chargeSummary')} className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {values.map(({ label, text, width, color }) => (
            <div key={label}>
              <dt className="text-xs text-zinc-500">{label}</dt>
              <dd className="font-medium tabular-nums">
                {text}
                {!curve && (
                  <div className={`mt-1.5 h-2 rounded-full overflow-hidden ${darkMode ? 'bg-zinc-700' : 'bg-zinc-200'}`}>
                    <div className={`h-full rounded-full ${color}`} style={{ width: `${width}%` }} />
                  </div>
                )}
              </dd>
            </div>
          ))}
        </dl>
      )}
      {curve && <PowerCurve curve={curve} averageKw={averageKw} units={units} darkMode={darkMode} />}
      {!curve && values.length === 0 && <p className="text-xs text-zinc-500">{t('battery.noChargeChart')}</p>}
    </>
  );
}

function SessionTimes({ session, date, units }: { session: ChargeSession; date: Intl.DateTimeFormat; units: Units }) {
  const { t } = useTranslation();
  const { start, end, plugIn, plugOut, seconds } = session;
  const time = (text?: string | null) => text && Number.isFinite(Date.parse(text)) ? date.format(new Date(text)) : null;
  const times = [
    { label: t('battery.plugIn'), value: time(plugIn) },
    { label: t('battery.chargeStart'), value: time(start) },
    { label: t('battery.chargeEnd'), value: time(end) },
    { label: t('battery.plugOut'), value: time(plugOut) },
    { label: t('battery.chargeDuration'), value: seconds != null ? units.elapsed(seconds) : null }
  ];
  return (
    <dl className="flex flex-wrap gap-x-6 gap-y-2">
      {times.map(({ label, value }) => value && (
        <div key={label}>
          <dt className="text-xs text-zinc-500">{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** When the last visible row opens, its details can be below the scroll area. */
const revealRow = (row: HTMLLIElement | null) => row?.scrollIntoView?.({ block: 'nearest' });

function SessionRow({ session, units, darkMode, date }: Display & { session: ChargeSession; date: Intl.DateTimeFormat }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const id = useId();
  const { start, energyKwh: reportedKwh, startPercent, endPercent, type } = session;
  const calculatedKwh = sessionEnergy(session);

  return (
    <li ref={open ? revealRow : null}>
      <button
        type="button" aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => setOpen(!open)}
        className={`flex items-center gap-3 w-full py-3 px-2 text-sm text-left rounded-lg transition-colors ${darkMode ? 'hover:bg-zinc-800/50' : 'hover:bg-zinc-50'}`}
      >
        <span className="flex-1">
          <span className="block font-medium">{date.format(new Date(start))}</span>{' '}
          <span className={`block text-xs ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
            {[type, startPercent != null && endPercent != null && `${units.percent(startPercent / 100)} → ${units.percent(endPercent / 100)}`].filter(Boolean).join(' · ')}
          </span>
        </span>{' '}
        {(calculatedKwh != null || reportedKwh != null) && (
          <span className="max-w-1/2 flex flex-wrap items-baseline justify-end gap-x-1.5 tabular-nums">
            {calculatedKwh != null && <span className="font-semibold whitespace-nowrap">{units.energy(calculatedKwh)}</span>}{' '}
            {reportedKwh != null && (
              // The row is a button, so it cannot contain an InfoTip. The note above the list has one for touch and keyboard.
              <span title={t('battery.reportedEnergyTip')} className={`cursor-help text-xs whitespace-nowrap ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>[{units.energy(reportedKwh)}]</span>
            )}
          </span>
        )}
        <svg className={`w-5 h-5 text-zinc-500 transition-transform ${open ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </button>
      {open && (
        <div id={id} className={`p-3 mb-3 rounded-xl text-sm space-y-4 ${darkMode ? 'bg-zinc-800/50' : 'bg-zinc-50'}`}>
          <SessionTimes session={session} date={date} units={units} />
          <SessionValues session={session} units={units} darkMode={darkMode} />
        </div>
      )}
    </li>
  );
}

export function ChargeHistory({ sessions, units, darkMode }: Display & { sessions: ChargeSession[] }) {
  const { t, language } = useTranslation();
  const date = new Intl.DateTimeFormat(language, { dateStyle: 'medium', timeStyle: 'short' });
  return (
    <div className="mt-4">
      <h4 className={`text-sm font-medium mb-1 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>{t('battery.chargeHistory')}</h4>
      <p className="relative text-xs text-zinc-500 mb-1">
        {t('battery.sessionEnergyNote')} {t('battery.reportedEnergyNote')}<InfoTip text={t('battery.reportedEnergyTip')} darkMode={darkMode} />
      </p>
      <ul tabIndex={0} aria-label={t('battery.chargeHistory')} className={`max-h-[30rem] overflow-y-auto pr-2 divide-y ${darkMode ? 'divide-zinc-800' : 'divide-zinc-200'}`}>
        {sessions.map(session => <SessionRow key={session.id} session={session} date={date} units={units} darkMode={darkMode} />)}
      </ul>
    </div>
  );
}
