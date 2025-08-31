// ============================================
// FILE: types/ima.d.ts
// ============================================
interface Window {
    google: {
        ima: {
            AdDisplayContainer: any;
            AdsLoader: any;
            AdsRequest: any;
            AdsRenderingSettings: any;
            ViewMode: {
                NORMAL: string;
                FULLSCREEN: string;
            };
            AdsManagerLoadedEvent: {
                Type: {
                    ADS_MANAGER_LOADED: string;
                };
            };
            AdErrorEvent: {
                Type: {
                    AD_ERROR: string;
                };
            };
            AdEvent: {
                Type: {
                    CONTENT_PAUSE_REQUESTED: string;
                    CONTENT_RESUME_REQUESTED: string;
                    ALL_ADS_COMPLETED: string;
                    LOADED: string;
                    STARTED: string;
                    COMPLETE: string;
                    CLICK: string;
                    PAUSED: string;
                    RESUMED: string;
                };
            };
        };
    };
}