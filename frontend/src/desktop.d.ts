// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export {};

export interface DesktopCredentialStatus {
  available: boolean;
  configured: string[];
  migrated: string[];
}

declare global {
  interface Window {
    vibeDesktop?: {
      isDesktop: boolean;
      restartBackend: () => Promise<boolean>;
      getCredentialStatus: () => Promise<DesktopCredentialStatus>;
      setCredential: (
        name: string,
        value: string | null,
      ) => Promise<DesktopCredentialStatus>;
    };
  }
}
