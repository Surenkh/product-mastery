import assert from 'node:assert/strict';
import { createServer } from 'vite';

const server = await createServer({
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true },
  optimizeDeps: { noDiscovery: true },
});

try {
  const {
    describePasswordRecoveryError,
    getPasswordResetRedirectUrl,
    inspectAuthUrl,
    normalizeAuthPath,
  } = await server.ssrLoadModule('/src/utils/authRecovery.ts');

  assert.equal(normalizeAuthPath('/reset-password/'), '/reset-password');
  assert.equal(
    getPasswordResetRedirectUrl('https://productmastery.app/'),
    'https://productmastery.app/reset-password'
  );

  const resetPath = inspectAuthUrl({
    pathname: '/reset-password',
    search: '',
    hash: '',
  });
  assert.equal(resetPath.isRecoveryPath, true);
  assert.equal(resetPath.isRecoveryIntent, true);
  assert.equal(resetPath.pkceCode, null);

  const implicitRecovery = inspectAuthUrl({
    pathname: '/',
    search: '',
    hash: '#access_token=access-123&refresh_token=refresh-456&expires_in=3600&type=recovery',
  });
  assert.equal(implicitRecovery.isRecoveryIntent, true);
  assert.equal(implicitRecovery.implicitAccessToken, 'access-123');
  assert.equal(implicitRecovery.implicitRefreshToken, 'refresh-456');
  assert.equal(implicitRecovery.hasRecoveryType, true);

  const pkceRecovery = inspectAuthUrl({
    pathname: '/reset-password',
    search: '?code=pkce-code-789',
    hash: '',
  });
  assert.equal(pkceRecovery.isRecoveryIntent, true);
  assert.equal(pkceRecovery.pkceCode, 'pkce-code-789');

  const expiredQuery = inspectAuthUrl({
    pathname: '/reset-password',
    search:
      '?error=access_denied&error_code=otp_expired&error_description=Email+link+is+invalid+or+has+expired',
    hash: '',
  });
  assert.equal(expiredQuery.isRecoveryIntent, true);
  assert.equal(expiredQuery.errorCode, 'otp_expired');
  assert.equal(expiredQuery.errorDescription, 'Email link is invalid or has expired');
  assert.match(
    describePasswordRecoveryError(expiredQuery.errorCode, expiredQuery.errorDescription),
    /invalid or has expired/i
  );

  const expiredLegacyHash = inspectAuthUrl({
    pathname: '/',
    search: '',
    hash: '#error=access_denied&error_code=otp_expired',
  });
  assert.equal(expiredLegacyHash.isRecoveryIntent, true);

  const oauthCode = inspectAuthUrl({
    pathname: '/',
    search: '?code=oauth-code',
    hash: '',
  });
  assert.equal(oauthCode.pkceCode, 'oauth-code');
  assert.equal(oauthCode.isRecoveryIntent, false);
  assert.equal(oauthCode.hasAuthCallbackParams, true);

  const normalPage = inspectAuthUrl({ pathname: '/', search: '', hash: '#overview' });
  assert.equal(normalPage.isRecoveryIntent, false);
  assert.equal(normalPage.hasAuthCallbackParams, false);

  const oauthError = inspectAuthUrl({
    pathname: '/',
    search: '?error=access_denied&error_description=User+denied+access',
    hash: '',
  });
  assert.equal(oauthError.isRecoveryIntent, false);

  console.log(
    'Password recovery detection passed: reset path, implicit hash, PKCE code, expired links, and OAuth exclusions.'
  );
} finally {
  await server.close();
}
