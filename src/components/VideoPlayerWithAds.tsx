// ============================================
// FILE: app/components/VideoPlayerWithAds.tsx
// ============================================
'use client';

import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';

interface VideoPlayerWithAdsProps {
    videoSrc: string;
    adTagUrl?: string;
    width?: number;
    height?: number;
    poster?: string;
}

const VideoPlayerWithAds: React.FC<VideoPlayerWithAdsProps> = ({
                                                                   videoSrc,
                                                                   adTagUrl ,
                                                                   width = 640,
                                                                   height = 360,
                                                                   poster,
                                                               }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const adContainerRef = useRef<HTMLDivElement>(null);
    const [isScriptLoaded, setIsScriptLoaded] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [showControls, setShowControls] = useState(false);
    const [adError, setAdError] = useState(false);

    const adsLoaderRef = useRef<any>(null);
    const adsManagerRef = useRef<any>(null);
    const adDisplayContainerRef = useRef<any>(null);

    useEffect(() => {
        if (!isScriptLoaded || !videoRef.current || !adContainerRef.current) return;

        const initializeIMA = () => {
            // @ts-ignore
            const google = window.google;

            // Create ad display container
            adDisplayContainerRef.current = new google.ima.AdDisplayContainer(
                adContainerRef.current,
                videoRef.current
            );

            // Create ads loader
            adsLoaderRef.current = new google.ima.AdsLoader(adDisplayContainerRef.current);

            // Add event listeners
            adsLoaderRef.current.addEventListener(
                google.ima.AdsManagerLoadedEvent.Type.ADS_MANAGER_LOADED,
                onAdsManagerLoaded,
                false
            );

            adsLoaderRef.current.addEventListener(
                google.ima.AdErrorEvent.Type.AD_ERROR,
                onAdError,
                false
            );
        };

        const onAdsManagerLoaded = (adsManagerLoadedEvent: any) => {
            // @ts-ignore
            const google = window.google;

            // Get the ads manager
            const adsRenderingSettings = new google.ima.AdsRenderingSettings();
            adsRenderingSettings.restoreCustomPlaybackStateOnAdBreakComplete = true;

            adsManagerRef.current = adsManagerLoadedEvent.getAdsManager(
                videoRef.current,
                adsRenderingSettings
            );

            // Add listeners to the ads manager
            adsManagerRef.current.addEventListener(
                google.ima.AdErrorEvent.Type.AD_ERROR,
                onAdError
            );

            adsManagerRef.current.addEventListener(
                google.ima.AdEvent.Type.CONTENT_PAUSE_REQUESTED,
                onContentPauseRequested
            );

            adsManagerRef.current.addEventListener(
                google.ima.AdEvent.Type.CONTENT_RESUME_REQUESTED,
                onContentResumeRequested
            );

            adsManagerRef.current.addEventListener(
                google.ima.AdEvent.Type.ALL_ADS_COMPLETED,
                onAdEvent
            );

            adsManagerRef.current.addEventListener(
                google.ima.AdEvent.Type.LOADED,
                onAdEvent
            );

            adsManagerRef.current.addEventListener(
                google.ima.AdEvent.Type.STARTED,
                onAdEvent
            );

            adsManagerRef.current.addEventListener(
                google.ima.AdEvent.Type.COMPLETE,
                onAdEvent
            );
        };

        const onAdError = (adErrorEvent: any) => {
            console.error('Ad error:', adErrorEvent.getError());
            setAdError(true);
            if (adsManagerRef.current) {
                adsManagerRef.current.destroy();
            }
            // Play content without ads
            playVideo();
        };

        const onContentPauseRequested = () => {
            if (videoRef.current) {
                videoRef.current.pause();
            }
        };

        const onContentResumeRequested = () => {
            playVideo();
        };

        const onAdEvent = (adEvent: any) => {
            // @ts-ignore
            const google = window.google;

            switch (adEvent.type) {
                case google.ima.AdEvent.Type.LOADED:
                    console.log('Ad loaded');
                    break;
                case google.ima.AdEvent.Type.STARTED:
                    console.log('Ad started');
                    break;
                case google.ima.AdEvent.Type.COMPLETE:
                    console.log('Ad complete');
                    break;
                case google.ima.AdEvent.Type.ALL_ADS_COMPLETED:
                    console.log('All ads completed');
                    setShowControls(true);
                    break;
            }
        };

        initializeIMA();

        return () => {
            if (adsManagerRef.current) {
                adsManagerRef.current.destroy();
            }
            if (adsLoaderRef.current) {
                adsLoaderRef.current.destroy();
            }
        };
    }, [isScriptLoaded]);

    const requestAds = () => {
        if (!adsLoaderRef.current || !adDisplayContainerRef.current) return;

        // @ts-ignore
        const google = window.google;

        // Initialize the container
        adDisplayContainerRef.current.initialize();

        // Request ads
        const adsRequest = new google.ima.AdsRequest();
        adsRequest.adTagUrl = adTagUrl;
        adsRequest.linearAdSlotWidth = width;
        adsRequest.linearAdSlotHeight = height;

        adsLoaderRef.current.requestAds(adsRequest);
    };

    const playAds = () => {
        if (!adsManagerRef.current) {
            playVideo();
            return;
        }

        try {
            // @ts-ignore
            const google = window.google;

            // Initialize and start ads
            adsManagerRef.current.init(width, height, google.ima.ViewMode.NORMAL);
            adsManagerRef.current.start();
        } catch (error) {
            console.error('Error playing ads:', error);
            playVideo();
        }
    };

    const playVideo = () => {
        if (videoRef.current) {
            videoRef.current.play();
            setIsPlaying(true);
            setShowControls(true);
        }
    };

    const handlePlayClick = () => {
        if (!isPlaying && !adError) {
            requestAds();
// Small delay to ensure ads are requested
            setTimeout(() => {
                playAds();
            }, 100);
        } else {
            playVideo();
        }
    };

    const handleVideoClick = () => {
        if (!showControls) {
            handlePlayClick();
        }
    };

    return (
        <>
            <Script
                src="https://imasdk.googleapis.com/js/sdkloader/ima3.js"
                strategy="afterInteractive"
                onLoad={() => setIsScriptLoaded(true)}
            />

            <div className="video-player-container" style={{ position: 'relative', width, height }}>
                <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                    <video
                        ref={videoRef}
                        width={width}
                        height={height}
                        poster={poster}
                        controls={showControls}
                        onClick={handleVideoClick}
                        style={{ width: '100%', height: '100%', backgroundColor: '#000' }}
                    >
                        <source src={videoSrc} type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>

                    {/* Ad container overlay */}
                    <div
                        ref={adContainerRef}
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            pointerEvents: isPlaying ? 'none' : 'auto',
                        }}
                    />

                    {/* Play button overlay */}
                    {!isPlaying && !showControls && (
                        <div
                            onClick={handlePlayClick}
                            style={{
                                position: 'absolute',
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                width: '80px',
                                height: '80px',
                                backgroundColor: 'rgba(0, 0, 0, 0.7)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                transition: 'background-color 0.3s',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.9)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
                            }}
                        >
                            <svg
                                width="40"
                                height="40"
                                viewBox="0 0 24 24"
                                fill="white"
                            >
                                <path d="M8 5v14l11-7z" />
                            </svg>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default VideoPlayerWithAds;