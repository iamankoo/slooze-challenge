'use client';

import React, { useState } from 'react';
import { gql } from '@apollo/client';
import { useMutation } from '@apollo/client/react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '../../lib/auth-store';
import { toast } from 'sonner';
import { LogIn } from 'lucide-react';

const LOGIN_MUTATION = gql`
  mutation Login($email: String!, $password: String!) {
    login(loginDto: { email: $email, password: $password }) {
      accessToken
      user {
        id
        name
        email
        role
        country
      }
    }
  }
`;

interface User {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'MANAGER' | 'MEMBER';
  country: 'INDIA' | 'USA';
}

interface LoginResponse {
  login: {
    accessToken: string;
    user: User;
  };
}

interface LoginVariables {
  email: string;
  password: string;
}

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] =
    useState('');

  const router = useRouter();

  const setLogin = useAuthStore(
    (state) => state.login
  );

  const [login, { loading }] = useMutation<
    LoginResponse,
    LoginVariables
  >(LOGIN_MUTATION, {
    onCompleted: (data) => {
      const { accessToken, user } =
        data.login;

      setLogin(accessToken, user);

      toast.success(
        `Welcome back, ${user.name}!`
      );

      router.push('/restaurants');
    },
    onError: (err) => {
      toast.error(
        err.message ||
          'Login failed. Please verify your credentials.'
      );
    },
  });

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error(
        'Please enter both email and password.'
      );
      return;
    }

    login({
      variables: { email, password },
    });
  };

  return (
    <div
      style={{
        display: 'flex',
        minHeight: '100vh',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
    >
      <div
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '400px',
          padding: '40px',
          textAlign: 'center',
        }}
      >
        <h1
          className="text-gradient"
          style={{
            fontSize: '2.5rem',
            marginBottom: '8px',
          }}
        >
          Slooze.
        </h1>

        <p
          className="text-muted"
          style={{ marginBottom: '32px' }}
        >
          Sign in to continue
        </p>

        <form
          onSubmit={handleSubmit}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            textAlign: 'left',
          }}
        >
          <div>
            <label
              className="input-label"
              htmlFor="email"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              className="input"
              placeholder="admin@slooze.com"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              disabled={loading}
              required
            />
          </div>

          <div>
            <label
              className="input-label"
              htmlFor="password"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              className="input"
              placeholder="••••••••"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              disabled={loading}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{
              width: '100%',
              marginTop: '10px',
            }}
            disabled={loading}
          >
            {loading ? (
              <span
                className="skeleton"
                style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                }}
              />
            ) : (
              <LogIn size={18} />
            )}

            {loading
              ? 'Signing in...'
              : 'Sign In'}
          </button>
        </form>

        <div
          style={{
            marginTop: '32px',
            fontSize: '0.85rem',
            color: 'var(--text-secondary)',
          }}
        >
          <div
            style={{
              marginBottom: '8px',
              fontWeight: 'bold',
            }}
          >
            Demo Accounts:
          </div>
          <p>admin@slooze.com / password123</p>
          <p>manager@slooze.com / password123</p>
          <p>
            member_india@slooze.com /
            password123
          </p>
        </div>
      </div>
    </div>
  );
}