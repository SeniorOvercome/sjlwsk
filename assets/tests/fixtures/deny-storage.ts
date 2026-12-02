// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export function installDenyStorage(): void {
    const boom = (): never => {
        throw new DOMException('site data is blocked', 'SecurityError');
    };
    Object.defineProperty(window, 'localStorage', { configurable: true, get: boom });
}
