import {Injectable, OnDestroy} from '@angular/core';
import Keycloak, {KeycloakLoginOptions} from 'keycloak-js';
import {environment} from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService implements OnDestroy {
  private keycloak?: Keycloak;
  private tokenRefreshTimerId?: ReturnType<typeof setInterval>;

  async init(): Promise<boolean> {
    if (!this.keycloak) {
      this.keycloak = new Keycloak({
        url: environment.keycloak.url,
        realm: environment.keycloak.realm,
        clientId: environment.keycloak.clientId
      });
    }

    try {
      const authenticated = await this.keycloak.init({
        onLoad: 'login-required',
        pkceMethod: 'S256',
        checkLoginIframe: false
      });

      this.startTokenRefresh();
      return authenticated;
    } catch (error) {
      console.error('Keycloak init failed. Check client Web Origins/Redirect URIs.', error);
      return false;
    }
  }

  login(options?: KeycloakLoginOptions): Promise<void> {
    this.ensureInitialized();
    return this.keycloak!.login({
      redirectUri: window.location.origin,
      ...options
    });
  }

  getUserInfo(): object {
    this.ensureInitialized();
    return this.keycloak?.tokenParsed ?? {};
  }

  logout(): Promise<void> {
    this.ensureInitialized();
    return this.keycloak!.logout({
      redirectUri: window.location.origin
    });
  }

  get token(): string | undefined {
    return this.keycloak?.token;
  }

  isLoggedIn(): boolean {
    return !!this.keycloak?.authenticated;
  }

  hasRole(role: string): boolean {
    if (!this.keycloak || !this.keycloak.tokenParsed) {
      return false;
    }

    const realmRoles = this.keycloak.realmAccess?.roles ?? [];
    const resourceRoles = Object.values(this.keycloak.resourceAccess ?? {})
      .flatMap(access => {
        const typedAccess = access as { roles?: string[] };
        return typedAccess.roles ?? [];
      });

    return realmRoles.includes(role) || resourceRoles.includes(role);
  }

  async updateToken(minValiditySeconds = 30): Promise<boolean> {
    if (!this.keycloak || !this.keycloak.authenticated) {
      return false;
    }

    try {
      return await this.keycloak.updateToken(minValiditySeconds);
    } catch (error) {
      console.error('Keycloak token refresh failed', error);
      return false;
    }
  }

  private startTokenRefresh(): void {
    if (this.tokenRefreshTimerId) {
      clearInterval(this.tokenRefreshTimerId);
    }

    this.tokenRefreshTimerId = setInterval(async () => {
      if (!this.isLoggedIn()) {
        return;
      }

      await this.updateToken(30);
    }, 30000);
  }

  private ensureInitialized(): void {
    if (!this.keycloak) {
      throw new Error('AuthService is not initialized. APP_INITIALIZER should call init() first.');
    }
  }

  ngOnDestroy(): void {
    if (this.tokenRefreshTimerId) {
      clearInterval(this.tokenRefreshTimerId);
    }
  }
}

