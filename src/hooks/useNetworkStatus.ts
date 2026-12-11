import { useAppSelector } from '../store/hooks';

export const useIsOnline = () => useAppSelector((s) => s.network.isOnline);
