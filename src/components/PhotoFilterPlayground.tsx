import React, {useState} from 'react';
import styles from './PhotoFilterPlayground.module.css';

type Adjustments = {
  brightness: number;
  contrast: number;
  saturation: number;
  warmth: number;
  softness: number;
};

const presets: {name: string; values: Adjustments}[] = [
  {name: 'Original', values: {brightness: 0, contrast: 1, saturation: 1, warmth: 0, softness: 0}},
  {name: 'Golden Hour', values: {brightness: 0.05, contrast: 1.1, saturation: 1.3, warmth: 35, softness: 0}},
  {name: 'Vintage', values: {brightness: 0.02, contrast: 0.9, saturation: 0.7, warmth: 20, softness: 0}},
  {name: 'Cinematic', values: {brightness: 0, contrast: 1.2, saturation: 1.2, warmth: 15, softness: 0}},
  {name: 'Soft Beauty', values: {brightness: 0.03, contrast: 1, saturation: 1.1, warmth: 10, softness: 1}},
  {name: 'Monochrome', values: {brightness: 0, contrast: 1.4, saturation: 0, warmth: 0, softness: 0}},
  {name: 'Pastel', values: {brightness: 0.06, contrast: 0.85, saturation: 0.8, warmth: 10, softness: 0.5}},
];

const controls: {key: keyof Adjustments; label: string; min: number; max: number; step: number}[] = [
  {key: 'brightness', label: 'Brightness', min: -1, max: 1, step: 0.01},
  {key: 'contrast', label: 'Contrast', min: 0, max: 3, step: 0.01},
  {key: 'saturation', label: 'Saturation', min: 0, max: 2, step: 0.01},
  {key: 'warmth', label: 'Warmth', min: 0, max: 100, step: 1},
  {key: 'softness', label: 'Softness', min: 0, max: 5, step: 0.1},
];

function makeCommand(values: Adjustments): string {
  const filters = [
    `eq=brightness=${values.brightness.toFixed(2)}:contrast=${values.contrast.toFixed(2)}:saturation=${values.saturation.toFixed(2)}`,
  ];

  if (values.warmth > 0) {
    const amount = (values.warmth * 0.003).toFixed(3);
    filters.push(`colorbalance=rm=${amount}:bm=-${amount}`);
  }
  if (values.softness > 0) {
    filters.push(`gblur=sigma=${values.softness.toFixed(1)}`);
  }

  return `ffmpeg -i input.jpg -vf "${filters.join(',')}" -frames:v 1 output.jpg`;
}

export default function PhotoFilterPlayground() {
  const [values, setValues] = useState<Adjustments>(presets[0].values);
  const [selected, setSelected] = useState<string | null>(presets[0].name);
  const [copyStatus, setCopyStatus] = useState('');
  const command = makeCommand(values);

  function applyPreset(preset: (typeof presets)[number]) {
    setValues(preset.values);
    setSelected(preset.name);
    setCopyStatus('');
  }

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(command);
      setCopyStatus('Copied!');
    } catch {
      setCopyStatus('Copy failed. Select and copy the command below.');
    }
  }

  return (
    <div className={styles.playground}>
      <div className={styles.presetLabel}>Select a filter preset</div>
      <div className={styles.presets} aria-label="Filter presets">
        {presets.map((preset) => (
          <button
            type="button"
            key={preset.name}
            className={styles.preset}
            aria-pressed={selected === preset.name}
            onClick={() => applyPreset(preset)}>
            {preset.name}
          </button>
        ))}
      </div>

      <div className={styles.controls}>
        {controls.map(({key, label, min, max, step}) => (
          <label className={styles.control} key={key}>
            <span className={styles.controlHeading}>
              <span>{label}</span>
              <span className={styles.value}>{key === 'warmth' ? `${values[key]}%` : values[key].toFixed(key === 'softness' ? 1 : 2)}</span>
            </span>
            <input
              type="range"
              aria-label={label}
              min={min}
              max={max}
              step={step}
              value={values[key]}
              onChange={(event) => {
                setValues({...values, [key]: Number(event.currentTarget.value)});
                setSelected(null);
                setCopyStatus('');
              }}
            />
          </label>
        ))}
      </div>

      <div className={styles.commandSection}>
        <div className={styles.commandHeading}>
          <strong>Generated FFmpeg command</strong>
          <button type="button" className={styles.copy} onClick={copyCommand}>Copy</button>
        </div>
        <code className={styles.command}>{command}</code>
        <div className={styles.status} role="status">{copyStatus}</div>
        <button type="button" className={styles.reset} onClick={() => applyPreset(presets[0])}>
          Reset adjustments
        </button>
      </div>
    </div>
  );
}
