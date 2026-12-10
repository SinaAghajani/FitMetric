
import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
    appId: "ir.sinaaghajani.fitmetric",
    appName: "FitMetric",
    webDir: "out",
    plugins: {
        SplashScreen: {
            launchShowDuration: 2000,
            launchAutoHide: true,
            launchFadeOutDuration: 300,
            backgroundColor: "#101827",
            androidSplashResourceName: "splash",
            androidScaleType: "CENTER_CROP",
            showSpinner: false,
            splashFullScreen: true,
            splashImmersive: false,
        },
    },
};

export default config;
