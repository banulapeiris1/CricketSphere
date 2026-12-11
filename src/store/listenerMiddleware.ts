import { createListenerMiddleware } from '@reduxjs/toolkit';

// Shared listener middleware. Feature listeners (favourites persistence,
// reconnect refresh) register themselves with startListening.
export const listenerMiddleware = createListenerMiddleware();
