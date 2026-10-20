import { useWindowDimensions } from 'react-native';

export interface CalcLayout {
  isLandscape: boolean;
  headerHeight: number;
  headerFontSize: number;
  displayFlex: number;
  keypadFlex: number;
  displayFontSize: number;
  keyFontSize: number;
  keyGap: number;
}

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export function useCalcLayout(): CalcLayout {
  const { width, height } = useWindowDimensions();
  const safeWidth = Math.max(width, 1);
  const safeHeight = Math.max(height, 1);
  const isLandscape = safeWidth > safeHeight;

  const headerHeight = clamp(safeHeight * 0.08, 36, 64);
  const displayFlex = isLandscape ? 1 : 2;
  const keypadFlex = isLandscape ? 2.2 : 3.2;

  const bodyHeight = Math.max(safeHeight - headerHeight, 1);
  const keypadHeight = (bodyHeight * keypadFlex) / (displayFlex + keypadFlex);
  const rowHeight = keypadHeight / 4;
  const columnWidth = safeWidth / 5;
  const keySize = Math.min(rowHeight, columnWidth);
  const displayHeight = bodyHeight - keypadHeight;

  return {
    isLandscape,
    headerHeight,
    headerFontSize: clamp(headerHeight * 0.42, 16, 28),
    displayFlex,
    keypadFlex,
    displayFontSize: clamp(displayHeight * 0.22, 16, 56),
    keyFontSize: clamp(keySize * 0.38, 12, 40),
    keyGap: clamp(keySize * 0.06, 2, 8),
  };
}
