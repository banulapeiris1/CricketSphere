import { useIsOnline } from '../hooks/useNetworkStatus';
import { getErrorMessage } from '../utils/errors';
import { EmptyState, ErrorState } from './StateMessage';

type Props = { error: unknown; onRetry: () => void; offlineMessage: string };

// Shown only when there is no data at all. Offline, it explains how to get
// data instead of showing an error (FR-30); online, it is a normal error + Retry.
export function UnavailableState({ error, onRetry, offlineMessage }: Props) {
  const isOnline = useIsOnline();
  if (!isOnline) {
    return (
      <EmptyState
        icon="cloud-off"
        message={offlineMessage}
        actionLabel="Retry"
        onAction={onRetry}
      />
    );
  }
  return <ErrorState message={getErrorMessage(error)} onRetry={onRetry} />;
}
