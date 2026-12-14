var APP_DATA = {
  "scenes": [
    {
      "id": "0-zur-technik",
      "name": "Zur Technik",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1472,
      "initialViewParameters": {
        "yaw": 0.06581251054747383,
        "pitch": -0.005395044814100913,
        "fov": 1.3595512931535918
      },
      "linkHotspots": [
        {
          "yaw": -0.16096982847846064,
          "pitch": 0.14364467472058529,
          "rotation": 0,
          "target": "1-zum-greenscreen"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-zum-greenscreen",
      "name": "Zum Greenscreen",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1472,
      "initialViewParameters": {
        "yaw": -2.995106824826337,
        "pitch": 0.046624139815076404,
        "fov": 1.3595512931535918
      },
      "linkHotspots": [
        {
          "yaw": 3.1386886459754297,
          "pitch": -0.010923854306907899,
          "rotation": 0,
          "target": "0-zur-technik"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -2.982209712568743,
          "pitch": 0.13618242331459207,
          "title": "Studiomikrofon",
          "text": "<br>"
        },
        {
          "yaw": 2.4812621432246713,
          "pitch": 0.17199290831257485,
          "title": "PTZ Kamera",
          "text": "<br>"
        },
        {
          "yaw": -2.5076981313120683,
          "pitch": -0.10580243130250722,
          "title": "Studiodisplay",
          "text": "<br>"
        }
      ]
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
