export type KeyKind = 'digit' | 'operator' | 'clear' | 'equals';

export interface KeyDef {
  label: string;
  kind: KeyKind;
  span?: number;
}

export const GRID_COLUMNS = 5;

export const KEY_ROWS: KeyDef[][] = [
  [
    { label: '7', kind: 'digit' },
    { label: '8', kind: 'digit' },
    { label: '9', kind: 'digit' },
    { label: 'C', kind: 'clear' },
    { label: 'AC', kind: 'clear' },
  ],
  [
    { label: '4', kind: 'digit' },
    { label: '5', kind: 'digit' },
    { label: '6', kind: 'digit' },
    { label: '+', kind: 'operator' },
    { label: '-', kind: 'operator' },
  ],
  [
    { label: '1', kind: 'digit' },
    { label: '2', kind: 'digit' },
    { label: '3', kind: 'digit' },
    { label: 'x', kind: 'operator' },
    { label: '/', kind: 'operator' },
  ],
  [
    { label: '0', kind: 'digit' },
    { label: '.', kind: 'digit' },
    { label: '00', kind: 'digit' },
    { label: '=', kind: 'equals', span: 2 },
  ],
];

export const ALL_KEY_LABELS: string[] = KEY_ROWS.flat().map((key) => key.label);
