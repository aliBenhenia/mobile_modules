import { renderHook } from '@testing-library/react-native';
import { useCalcLayout } from '../src/hooks/useCalcLayout';

jest.mock('react-native/Libraries/Utilities/useWindowDimensions', () => ({
  __esModule: true,
  default: jest.fn(),
}));

const mockDimensions: jest.Mock = jest.requireMock(
  'react-native/Libraries/Utilities/useWindowDimensions',
).default;

async function layoutFor(width: number, height: number) {
  mockDimensions.mockReturnValue({ width, height, scale: 2, fontScale: 1 });
  const { result } = await renderHook(() => useCalcLayout());
  return result.current;
}

describe('useCalcLayout - responsive sizing', () => {
  it('detects portrait and landscape', async () => {
    expect((await layoutFor(390, 844)).isLandscape).toBe(false);
    expect((await layoutFor(844, 390)).isLandscape).toBe(true);
  });

  it('gives the keypad more room than the display in both orientations', async () => {
    for (const [w, h] of [[390, 844], [844, 390]]) {
      const layout = await layoutFor(w, h);
      expect(layout.keypadFlex).toBeGreaterThan(layout.displayFlex);
    }
  });

  it('keeps key labels smaller than a key cell in landscape', async () => {
    const width = 844;
    const height = 390;
    const layout = await layoutFor(width, height);
    const body = height - layout.headerHeight;
    const rowHeight = (body * layout.keypadFlex) / (layout.displayFlex + layout.keypadFlex) / 4;
    expect(layout.keyFontSize * 1.2).toBeLessThan(rowHeight);
  });

  it('scales fonts up on tablets', async () => {
    const phone = await layoutFor(390, 844);
    const tablet = await layoutFor(1024, 1366);
    expect(tablet.keyFontSize).toBeGreaterThan(phone.keyFontSize);
  });

  it('returns finite sizes for a zero-size window', async () => {
    const layout = await layoutFor(0, 0);
    Object.values(layout).forEach((value) => {
      if (typeof value === 'number') expect(Number.isFinite(value)).toBe(true);
    });
  });
});
