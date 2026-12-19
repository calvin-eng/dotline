// Update paths, dimensions and position here when replacing an image.
export const imageAssets = {
  "aboutBg": {
    "url": "/assets/u_commercial.jpg",
    "width": 1024,
    "height": 1024,
    "position": "center"
  },
  "logo": {
    "url": "/assets/logo.jpg",
    "width": 720,
    "height": 720,
    "position": "center"
  },
  "uIndustrial": {
    "url": "/assets/u_industrial.jpg",
    "width": 960,
    "height": 540,
    "position": "center"
  },
  "uBungalow": {
    "url": "/assets/u_bungalow.jpg",
    "width": 1024,
    "height": 1024,
    "position": "center"
  },
  "uVillaModern": {
    "url": "/assets/u_villa_modern.jpg",
    "width": 1024,
    "height": 1024,
    "position": "center"
  },
  "uVillaExec": {
    "url": "/assets/u_villa_exec.jpg",
    "width": 1024,
    "height": 1024,
    "position": "center"
  },
  "uSilos": {
    "url": "/assets/u_silos.jpg",
    "width": 1024,
    "height": 1024,
    "position": "center"
  },
  "uCommercial": {
    "url": "/assets/u_commercial.jpg",
    "width": 1024,
    "height": 1024,
    "position": "center"
  },
  "uBungalow2": {
    "url": "/assets/u_bungalow2.jpg",
    "width": 1024,
    "height": 1024,
    "position": "center"
  },
  "uApartment": {
    "url": "/assets/u_apartment.jpg",
    "width": 1024,
    "height": 1024,
    "position": "center"
  },
  "uVillaBrick": {
    "url": "/assets/u_villa_brick.jpg",
    "width": 1024,
    "height": 1024,
    "position": "center"
  },
  "heroTower": {
    "url": "/assets/hero_tower.jpg",
    "width": 1080,
    "height": 1080,
    "position": "center"
  },
  "calrixLogo": {
    "url": "/assets/calrix_logo.png",
    "width": 703,
    "height": 586,
    "position": "center"
  },
  "healthSafety": {
    "url": "/assets/health_safety.webp",
    "width": 1200,
    "height": 896,
    "position": "center"
  },
  "pImg9": {
    "url": "/assets/image_9.jpg",
    "width": 1080,
    "height": 1080,
    "position": "center"
  },
  "pImg15": {
    "url": "/assets/image_15.jpg",
    "width": 900,
    "height": 922,
    "position": "center"
  },
  "pImg25": {
    "url": "/assets/image_25.jpg",
    "width": 1024,
    "height": 1024,
    "position": "center"
  },
  "pImg13": {
    "url": "/assets/image_13.jpg",
    "width": 1024,
    "height": 1024,
    "position": "center"
  },
  "pImg14": {
    "url": "/assets/image_14.jpg",
    "width": 900,
    "height": 900,
    "position": "center"
  },
  "pProj3": {
    "url": "/assets/project_3.jpg",
    "width": 1024,
    "height": 1024,
    "position": "center"
  },
  "pProj4": {
    "url": "/assets/project_4.jpg",
    "width": 1024,
    "height": 1024,
    "position": "center"
  },
  "pProj6": {
    "url": "/assets/project_6.jpg",
    "width": 1080,
    "height": 1080,
    "position": "center"
  },
  "wa1": {
    "url": "/assets/dotline_wa_1.webp",
    "width": 844,
    "height": 844,
    "position": "center"
  },
  "wa2": {
    "url": "/assets/dotline_wa_2.webp",
    "width": 841,
    "height": 841,
    "position": "center"
  },
  "wa3": {
    "url": "/assets/dotline_wa_3.webp",
    "width": 835,
    "height": 817,
    "position": "center"
  },
  "wa4": {
    "url": "/assets/dotline_wa_4.webp",
    "width": 811,
    "height": 802,
    "position": "center"
  },
  "wa5": {
    "url": "/assets/dotline_wa_5.webp",
    "width": 886,
    "height": 474,
    "position": "center"
  },
  "wa6": {
    "url": "/assets/dotline_wa_6.webp",
    "width": 886,
    "height": 868,
    "position": "center"
  },
  "wa7": {
    "url": "/assets/dotline_wa_7.webp",
    "width": 844,
    "height": 879,
    "position": "center"
  },
  "wa8": {
    "url": "/assets/dotline_wa_8.webp",
    "width": 885,
    "height": 879,
    "position": "center"
  },
  "wa9": {
    "url": "/assets/dotline_wa_9.webp",
    "width": 868,
    "height": 880,
    "position": "center"
  },
  "wa0": {
    "url": "/assets/dotline_wa0.webp",
    "width": 880,
    "height": 879,
    "position": "center"
  },
  "silo1": {
    "url": "/assets/dotline_silo1.jpg",
    "width": 1280,
    "height": 1024,
    "position": "center"
  },
  "silo2": {
    "url": "/assets/dotline_silo2.jpg",
    "width": 1280,
    "height": 1024,
    "position": "center"
  },
  "silo3": {
    "url": "/assets/dotline_silo3.jpg",
    "width": 1280,
    "height": 1024,
    "position": "center"
  },
  "int1": {
    "url": "/assets/dotline_int1.jpg",
    "width": 1280,
    "height": 1024,
    "position": "center"
  },
  "int2": {
    "url": "/assets/dotline_int2.jpg",
    "width": 1280,
    "height": 1024,
    "position": "center"
  }
} as const;

export const imageMetadata = new Map<string, { width: number; height: number; position: string }>(
  Object.values(imageAssets).map(image => [image.url, image] as const)
);
