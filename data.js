var APP_DATA = {
  "scenes": [
    {
      "id": "0-entry",
      "name": "ENTRY",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.21639543109657922,
          "pitch": 0.4850251026646131,
          "rotation": 0,
          "target": "1-living-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-living-1",
      "name": "LIVING 1",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.02664066181156599,
          "pitch": 0.5512896953274602,
          "rotation": 0,
          "target": "2-living-2"
        },
        {
          "yaw": 1.3833706726647819,
          "pitch": 0.5199825825586757,
          "rotation": 0,
          "target": "3-dining-1"
        },
        {
          "yaw": -1.6844550560196527,
          "pitch": 0.6286280800938506,
          "rotation": 0,
          "target": "0-entry"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-living-2",
      "name": "LIVING 2",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.4105066889427782,
          "pitch": 0.39020067302960726,
          "rotation": 0,
          "target": "3-dining-1"
        },
        {
          "yaw": 1.7736501131243712,
          "pitch": 0.7238397793422919,
          "rotation": 1.5707963267948966,
          "target": "0-entry"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-dining-1",
      "name": "DINING 1",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.2712485292526436
      },
      "linkHotspots": [
        {
          "yaw": -0.02697217361486004,
          "pitch": 0.5246809756634665,
          "rotation": 0,
          "target": "4-dining-2"
        },
        {
          "yaw": 1.1056725168252495,
          "pitch": 0.3659146537793525,
          "rotation": 0,
          "target": "24-kitchen-1"
        },
        {
          "yaw": 1.4111258826837378,
          "pitch": 0.3335016520274525,
          "rotation": 0,
          "target": "5-wash-area"
        },
        {
          "yaw": -1.8510711050775832,
          "pitch": 0.7905760025353441,
          "rotation": 0,
          "target": "1-living-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-dining-2",
      "name": "DINING 2",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.2712481120898889
      },
      "linkHotspots": [
        {
          "yaw": -0.24406960520399146,
          "pitch": 0.5404986094753852,
          "rotation": 0,
          "target": "3-dining-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-wash-area",
      "name": "WASH AREA",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.1749070102910013
      },
      "linkHotspots": [
        {
          "yaw": -0.5274689133823625,
          "pitch": 0.39141753141507607,
          "rotation": 0,
          "target": "24-kitchen-1"
        },
        {
          "yaw": 0.7371227317294924,
          "pitch": 0.4530900433161804,
          "rotation": 0,
          "target": "16-bedroom-2"
        },
        {
          "yaw": -1.1476473798912252,
          "pitch": 0.39341018711296627,
          "rotation": 0,
          "target": "3-dining-1"
        },
        {
          "yaw": 2.1416250182696945,
          "pitch": 0.48243020092151667,
          "rotation": 0.7853981633974483,
          "target": "13-bedroom-1"
        },
        {
          "yaw": 2.8262545422797736,
          "pitch": 0.35571613360440324,
          "rotation": 0,
          "target": "11-prayer-area-1"
        },
        {
          "yaw": 3.0153245562536517,
          "pitch": 0.7322844331617855,
          "rotation": 0,
          "target": "6-ironing-area"
        },
        {
          "yaw": -2.1925104850876345,
          "pitch": 0.45771177408632724,
          "rotation": 0,
          "target": "7-study-area-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-ironing-area",
      "name": "IRONING AREA",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -0.2912535904066438,
          "pitch": 0.33563829508634235,
          "rotation": 0,
          "target": "11-prayer-area-1"
        },
        {
          "yaw": -1.1383345919479737,
          "pitch": 0.46243183367312923,
          "rotation": 1.5707963267948966,
          "target": "13-bedroom-1"
        },
        {
          "yaw": -2.5737047726930093,
          "pitch": 0.35472134961023016,
          "rotation": 5.497787143782138,
          "target": "16-bedroom-2"
        },
        {
          "yaw": 3.111044279450071,
          "pitch": 0.3260677130507066,
          "rotation": 0,
          "target": "5-wash-area"
        },
        {
          "yaw": 2.6431689614649354,
          "pitch": 0.27066179681457747,
          "rotation": 0,
          "target": "24-kitchen-1"
        },
        {
          "yaw": 1.67409975759072,
          "pitch": 0.4423679088972037,
          "rotation": 4.71238898038469,
          "target": "7-study-area-1"
        },
        {
          "yaw": 2.2105011276786852,
          "pitch": 0.2903494450658144,
          "rotation": 0,
          "target": "3-dining-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-study-area-1",
      "name": "STUDY AREA 1",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -0.1836190456776734,
          "pitch": 0.5207620117517955,
          "rotation": 0,
          "target": "8-study-area-2"
        },
        {
          "yaw": 2.939361722402376,
          "pitch": 0.6912856303252806,
          "rotation": 0,
          "target": "3-dining-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-study-area-2",
      "name": "STUDY AREA 2",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.039949214150858836,
          "pitch": 0.5030454794328332,
          "rotation": 0,
          "target": "7-study-area-1"
        },
        {
          "yaw": -0.7745690405972816,
          "pitch": 0.31611663100161813,
          "rotation": 11.780972450961727,
          "target": "9-passage"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-passage",
      "name": "PASSAGE",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -0.05767109296156114,
          "pitch": 0.5245401317461429,
          "rotation": 0,
          "target": "10-storage-area"
        },
        {
          "yaw": -2.047175534561248,
          "pitch": 0.39843938874910023,
          "rotation": 0,
          "target": "21-bedroom-4"
        },
        {
          "yaw": 0.296263740961761,
          "pitch": 0.2877493916274574,
          "rotation": 0,
          "target": "18-bedroom-3"
        },
        {
          "yaw": -1.5479862273209388,
          "pitch": 0.49208996601928945,
          "rotation": 0,
          "target": "7-study-area-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-storage-area",
      "name": "STORAGE AREA",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 1.735860995712974,
          "pitch": 0.7249171308332905,
          "rotation": 0,
          "target": "18-bedroom-3"
        },
        {
          "yaw": -1.1069995191303228,
          "pitch": 0.40256753450136706,
          "rotation": 0,
          "target": "9-passage"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-prayer-area-1",
      "name": "PRAYER AREA 1",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.017762852657837058,
          "pitch": 0.5891236419610575,
          "rotation": 0,
          "target": "12-prayer-area2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "12-prayer-area2",
      "name": "PRAYER AREA2",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 2.091150700021017,
          "pitch": 0.7787141729953895,
          "rotation": 0,
          "target": "6-ironing-area"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "13-bedroom-1",
      "name": "BEDROOM 1",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.2769308225026741,
          "pitch": 0.4497356004460151,
          "rotation": 0,
          "target": "14-bedroom-12"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "14-bedroom-12",
      "name": "BEDROOM 1.2",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -0.7262764979433367,
          "pitch": 0.4960847260658383,
          "rotation": 0,
          "target": "15-bedroom-13"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "15-bedroom-13",
      "name": "BEDROOM 1.3",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.2712583549597687
      },
      "linkHotspots": [
        {
          "yaw": 0.750114609053643,
          "pitch": 0.45349925968574034,
          "rotation": 1.5707963267948966,
          "target": "3-dining-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "16-bedroom-2",
      "name": "BEDROOM 2",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.271252651127627
      },
      "linkHotspots": [
        {
          "yaw": 0.4196797458078265,
          "pitch": 0.46542902536342545,
          "rotation": 0,
          "target": "17-bedroom-22"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "17-bedroom-22",
      "name": "BEDROOM 2.2",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.2712498202291274
      },
      "linkHotspots": [
        {
          "yaw": -0.9425450553192949,
          "pitch": 0.4603806599801228,
          "rotation": 4.71238898038469,
          "target": "3-dining-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "18-bedroom-3",
      "name": "BEDROOM 3",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.3916868711989139,
          "pitch": 0.5028766853922768,
          "rotation": 0,
          "target": "19-bedroom--32"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "19-bedroom--32",
      "name": "BEDROOM  3.2",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.6222085036354859,
          "pitch": 0.4891562913428871,
          "rotation": 0,
          "target": "20-bedroom-33"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "20-bedroom-33",
      "name": "BEDROOM 3.3",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 2.8260767038155237,
          "pitch": 0.4967757255685683,
          "rotation": 0.7853981633974483,
          "target": "9-passage"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "21-bedroom-4",
      "name": "BEDROOM 4",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.2091766827332127
      },
      "linkHotspots": [
        {
          "yaw": 0.4771198601280737,
          "pitch": 0.4627906871402594,
          "rotation": 0,
          "target": "22-bedroom-42"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "22-bedroom-42",
      "name": "BEDROOM 4.2",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.1654650807481552
      },
      "linkHotspots": [
        {
          "yaw": -0.4846405929921538,
          "pitch": 0.4427074670849116,
          "rotation": 0,
          "target": "23-bedroom-43"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "23-bedroom-43",
      "name": "BEDROOM 4.3",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.271249639887569
      },
      "linkHotspots": [
        {
          "yaw": 0.7366150804741487,
          "pitch": 0.43084262294830467,
          "rotation": 1.5707963267948966,
          "target": "9-passage"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "24-kitchen-1",
      "name": "KITCHEN 1",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.4086382751966049,
          "pitch": 0.4840243549828269,
          "rotation": 0,
          "target": "25-kitchen-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "25-kitchen-2",
      "name": "KITCHEN 2",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -0.017762767003191016,
          "pitch": 0.5673272209594984,
          "rotation": 0,
          "target": "26-kitchen-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "26-kitchen-3",
      "name": "KITCHEN 3",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -0.25002344185489633,
          "pitch": 0.5326771408257169,
          "rotation": 0,
          "target": "27-kitchen-4"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "27-kitchen-4",
      "name": "KITCHEN 4",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -0.3821649863521248,
          "pitch": 0.336910628356744,
          "rotation": 0,
          "target": "3-dining-1"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "HARRIS KARTHALA - FINAL",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
