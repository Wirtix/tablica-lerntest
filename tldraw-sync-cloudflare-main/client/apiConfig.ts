const RAW_SYNC_SERVER_ORIGIN = (import.meta.env.VITE_SYNC_SERVER_ORIGIN as string | undefined)?.trim()
const SYNC_SERVER_ORIGIN = RAW_SYNC_SERVER_ORIGIN?.replace(/\/$/, '')

export function getSyncServerOrigin() {
        if (SYNC_SERVER_ORIGIN && SYNC_SERVER_ORIGIN.length > 0) {
                return SYNC_SERVER_ORIGIN
        }
        return window.location.origin
}
