import { createApi } from '@reduxjs/toolkit/query/react';
import { TOKEN_LIFETIME_MINS } from '../../constants/config';
import { dummyJsonBaseQuery } from '../../services/http/dummyJsonClient';
import type {
  AuthUser,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
} from './auth.types';

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: dummyJsonBaseQuery,
  endpoints: (build) => ({
    login: build.mutation<LoginResponse, LoginRequest>({
      query: ({ username, password }) => ({
        url: '/auth/login',
        method: 'POST',
        body: { username, password, expiresInMins: TOKEN_LIFETIME_MINS },
      }),
    }),
    register: build.mutation<RegisterResponse, RegisterRequest>({
      query: (body) => ({ url: '/users/add', method: 'POST', body }),
    }),
    getMe: build.query<AuthUser, void>({
      query: () => '/auth/me',
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation, useGetMeQuery } = authApi;
