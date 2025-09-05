# 🏟️ Bundesliga Logo Structure & Abbreviations

## 📁 **Expected Folder Structure**

```
public/bundesliga/
├── 1liga/
│   ├── FCB.svg (FC Bayern München)
│   ├── BVB.svg (Borussia Dortmund)
│   ├── B04.svg (Bayer 04 Leverkusen)
│   ├── RBL.svg (RB Leipzig)
│   ├── SGE.svg (Eintracht Frankfurt)
│   ├── SCF.svg (Sport-Club Freiburg)
│   ├── HSV.svg (Hamburger SV)
│   ├── FCH.svg (1. FC Heidenheim 1846)
│   ├── TSG.svg (TSG Hoffenheim)
│   ├── KOE.svg (1. FC Köln)
│   ├── FCU.svg (1. FC Union Berlin)
│   ├── BMG.svg (Borussia Mönchengladbach)
│   ├── M05.svg (1. FSV Mainz 05)
│   ├── VFB.svg (VfB Stuttgart)
│   ├── WOB.svg (VfL Wolfsburg)
│   ├── SVW.svg (SV Werder Bremen)
│   ├── FCA.svg (FC Augsburg)
│   └── STP.svg (FC St. Pauli)
└── 2liga/
    ├── H96.svg (Hannover 96)
    ├── S04.svg (FC Schalke 04)
    ├── ELV.svg (SV 07 Elversberg)
    ├── KSC.svg (Karlsruher SC)
    ├── DSC.svg (DSC Arminia Bielefeld)
    ├── SVD.svg (SV Darmstadt 98)
    ├── PRM.svg (SC Preußen Münster)
    ├── EBS.svg (Eintracht Braunschweig)
    ├── FCK.svg (1. FC Kaiserslautern)
    ├── SGF.svg (SpVgg Greuther Fürth)
    ├── SCP.svg (SC Paderborn 07)
    ├── F95.svg (Fortuna Düsseldorf)
    ├── SGD.svg (SG Dynamo Dresden)
    ├── KSV.svg (Holstein Kiel)
    ├── FCM.svg (1. FC Magdeburg)
    ├── BOC.svg (VfL Bochum 1848)
    ├── BSC.svg (Hertha BSC)
    └── FCN.svg (1. FC Nürnberg)
```

## 🏆 **1. Bundesliga Teams (18 teams)**

| Code | Team Name |
|------|-----------|
| FCB  | FC Bayern München |
| BVB  | Borussia Dortmund |
| B04  | Bayer 04 Leverkusen |
| RBL  | RB Leipzig |
| SGE  | Eintracht Frankfurt |
| SCF  | Sport-Club Freiburg |
| HSV  | Hamburger SV |
| FCH  | 1. FC Heidenheim 1846 |
| TSG  | TSG Hoffenheim |
| KOE  | 1. FC Köln |
| FCU  | 1. FC Union Berlin |
| BMG  | Borussia Mönchengladbach |
| M05  | 1. FSV Mainz 05 |
| VFB  | VfB Stuttgart |
| WOB  | VfL Wolfsburg |
| SVW  | SV Werder Bremen |
| FCA  | FC Augsburg |
| STP  | FC St. Pauli |

## 🥈 **2. Bundesliga Teams (18 teams)**

| Code | Team Name |
|------|-----------|
| H96  | Hannover 96 |
| S04  | FC Schalke 04 |
| ELV  | SV 07 Elversberg |
| KSC  | Karlsruher SC |
| DSC  | DSC Arminia Bielefeld |
| SVD  | SV Darmstadt 98 |
| PRM  | SC Preußen Münster |
| EBS  | Eintracht Braunschweig |
| FCK  | 1. FC Kaiserslautern |
| SGF  | SpVgg Greuther Fürth |
| SCP  | SC Paderborn 07 |
| F95  | Fortuna Düsseldorf |
| SGD  | SG Dynamo Dresden |
| KSV  | Holstein Kiel |
| FCM  | 1. FC Magdeburg |
| BOC  | VfL Bochum 1848 |
| BSC  | Hertha BSC |
| FCN  | 1. FC Nürnberg |

## 🎯 **Test URLs with New Structure**

### **1. Bundesliga Classic**
```
http://localhost:5174/#?h=Der+Klassiker&t1=FCB&t2=BVB&s=v3&show=1
```

### **2. Bundesliga Top 4**
```
http://localhost:5174/#?h=Champions+League&l2=Leipzig+vs+Leverkusen&t1=RBL&t2=B04&s=v1&show=12
```

### **3. 2. Bundesliga Derby**
```
http://localhost:5174/#?h=Revierderby&l2=Schalke+vs+Dortmund&t1=S04&t2=BVB&s=v4&show=12
```

### **4. Mixed Liga Match**
```
http://localhost:5174/#?h=DFB+Pokal&l2=Hoffenheim+vs+Hannover&t1=TSG&t2=H96&s=v2&show=12
```

## 📋 **Next Steps**

1. **Move/rename your logo files** to match the structure above
2. **Rename files** to use the exact abbreviations (FCB.svg, BVB.svg, etc.)
3. **Test the URLs** above to verify they work
4. **If folders need renaming**, run: `mv "untitled folder" "2liga"`

## 🔧 **File Naming Rules**

- Use **exactly** the abbreviations from the CSV (case-sensitive)
- File format: `CODE.svg` (e.g., `FCB.svg`, `S04.svg`)
- Place in correct liga folder (`1liga` or `2liga`)
- Ensure SVG files are optimized for web use

All 36 team logos are now properly mapped and ready to use! 🎉