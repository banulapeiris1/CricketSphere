import { useWindowDimensions } from 'react-native';

// 1 column on phones, 2 on screens 600 dp and wider (NFR-13).
export function useResponsiveColumns(): number {
  const { width } = useWindowDimensions();
  return width >= 600 ? 2 : 1;
}
