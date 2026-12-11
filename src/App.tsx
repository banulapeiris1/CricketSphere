import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { RootNavigator } from './navigation/RootNavigator';
import { startNetworkMonitor } from './services/network/networkMonitor';
import { store } from './store';

export default function App() {
  // Watch connectivity for the whole app lifetime (offline banner + refetch).
  useEffect(() => startNetworkMonitor(store.dispatch), []);

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <RootNavigator />
        <StatusBar style="auto" />
      </SafeAreaProvider>
    </Provider>
  );
}
