---
title: "Las demás ramas hermanas"
description: "Seguridad física, factor humano, COMSEC, hardware, automotriz, biomédica, IA y más."
sidebar:
  order: 3
---

```
SEGURIDAD FÍSICA Y AMBIENTAL
├── Control de acceso físico (tarjetas, biometría, torniquetes, mantraps)
├── Videovigilancia (CCTV, analítica de video) y detección de intrusiones
├── CPTED: prevención del delito mediante diseño ambiental
├── Protección de centros de datos (energía, clima, incendio, inundación; niveles Uptime Tier I-IV)
├── Protección ejecutiva y de eventos
├── [+] Seguridad electrónica convergente (cámaras y controladoras IP = activos de red) ⇄ IoT
├── Roles: Physical Security Manager, Ingeniero de seguridad electrónica, Data Center Security Lead
└── Certs: {ASIS APP → ASIS PSP → ASIS CPP; Uptime ATD/ATS para centros de datos}

SEGURIDAD DE PERSONAL (FACTOR HUMANO)
├── Verificación de antecedentes y habilitaciones de seguridad (security clearance)
├── Concienciación, simulaciones de phishing y cultura de seguridad
├── Programa de amenaza interna (Insider Threat) y análisis de comportamiento (UEBA)
├── Ingeniería social (defensiva)
├── [+] Usable Security / Seguridad centrada en las personas ⇄ UX
├── [+] Psicología del adversario y perfilado criminal ⇄ Criminología
├── Roles: Security Awareness Manager, Insider Threat Analyst, Behavioral Analyst
└── Certs: {SANS SSAP (Security Awareness Professional) → CERT Insider Threat Program Manager Certificate → ASIS CPP}

SEGURIDAD OPERACIONAL (OPSEC / GRC)
├── OPSEC: proceso de 5 pasos (identificar info crítica, amenazas, vulnerabilidades, riesgo, contramedidas)
├── Seguridad de operaciones de TI (gestión de cambios, ITIL, segregación de funciones, logging)
├── Clasificación y manejo de información
├── [+] Gestión de crisis y comunicación durante incidentes
├── [+] Seguridad de viajes y de huella digital de ejecutivos
├── Roles: OPSEC Officer, Security Operations Manager, Crisis Manager
└── Certs: {ITIL 4 Foundation → cursos OPSEC del IOSS (EE. UU.) → CISSP dominio 7 · CBCP}

SEGURIDAD DE TELECOMUNICACIONES (COMSEC)
├── TRANSEC: protección de la transmisión (salto de frecuencia, anti-interferencia)
├── CRYPTOSEC: cifrado de comunicaciones de alto nivel (equipos tipo Type 1)
├── EMSEC / TEMPEST: control de emanaciones electromagnéticas ⇄ Física
├── Seguridad de señalización (SS7, Diameter, GTP, SIP/VoIP)
├── Seguridad 4G/5G (núcleo, slicing, SIM/eSIM)
├── Seguridad satelital y de radiofrecuencia (SDR, GNSS spoofing/jamming)
├── [+] SIGINT y guerra electrónica (EW) ⇄ Defensa nacional
├── [+] QKD: distribución cuántica de llaves ⇄ Física Cuántica
├── Roles: Telecom Security Engineer, RF Security Analyst, COMSEC Custodian
└── Certs: {CCNA → GSMA / 3GPP formación → GAWN (inalámbrico) → habilitaciones militares}

SEGURIDAD EN HARDWARE / ELECTRÓNICA
├── Raíces de confianza (TPM, Secure Element, Secure Boot, arranque medido)
├── Entornos de ejecución confiable (Intel SGX/TDX, ARM TrustZone, AMD SEV)
├── Ataques físicos: inyección de fallos (glitching de voltaje/reloj/láser), JTAG/UART/SWD
├── Canal lateral (análisis de potencia SPA/DPA, electromagnético)
├── Seguridad de firmware y BIOS/UEFI
├── [+] Cadena de suministro de hardware (troyanos de hardware, componentes falsificados)
├── [+] Diseño seguro de chips (verificación RTL, RISC-V seguro)
├── Roles: Hardware Security Engineer, Embedded Security Engineer, Firmware Researcher
└── Certs: {Cursos prácticos (Hardware Hacking, ChipWhisperer) → GICSP → FIPS 140-3 / Common Criteria
           como evaluador (CCTL) · aquí el posgrado en electrónica pesa más}

SEGURIDAD AUTOMOTRIZ / AEROESPACIAL
├── Automotriz: CAN bus, ECUs, telemática, OTA, V2X; ISO/SAE 21434, UNECE R155/R156
├── Seguridad funcional (Safety) vs ciberseguridad (Security): ISO 26262 ⇄ Mecatrónica
├── Aviónica: DO-326A / ED-202A, ARINC 429, ADS-B
├── Espacio: seguridad de satélites, estaciones terrenas y enlaces
├── [+] Ferroviario (IEC 62443 / TS 50701) y marítimo (IMO, buques conectados)
├── [+] Drones y vehículos autónomos
├── Roles: Automotive Security Engineer, Avionics Security Engineer, Product Cyber Lead
└── Certs: {Formaciones ISO/SAE 21434 (TÜV) → certificados de ingeniero de ciberseguridad automotriz (TÜV, SAE)
           → Certificaciones de autoridades aeronáuticas · fuerte componente de ingeniería}

SEGURIDAD BIOMÉDICA
├── Dispositivos médicos conectados (marcapasos, bombas de insulina) — FDA premarket cybersecurity, IEC 81001-5-1
├── Seguridad hospitalaria (redes clínicas, PACS/DICOM, HL7/FHIR)
├── Privacidad de datos de salud (HIPAA, historia clínica electrónica)
├── [+] Bioseguridad digital / ciberbioseguridad (laboratorios, secuenciación genética)
├── Roles: Medical Device Security Engineer, Healthcare CISO, Clinical Engineering Security
└── Certs: {HCISPP (ISC²) → CPHIMS → CISSP/CISM con foco salud}

SEGURIDAD EN INTELIGENCIA ARTIFICIAL
├── Seguridad DE la IA (proteger los modelos)
│   ├── Prompt injection directa e indirecta, jailbreaks (OWASP Top 10 para LLM)
│   ├── Envenenamiento de datos y puertas traseras en modelos
│   ├── Ejemplos adversarios y evasión
│   ├── Extracción/robo de modelos e inferencia de pertenencia
│   ├── Seguridad de agentes de IA (permisos, herramientas, uso de MCP, aislamiento)
│   └── Seguridad de la cadena de suministro ML (modelos y datasets de terceros)
├── IA PARA la seguridad (usar IA para defender)
│   ├── Detección de anomalías, triaje automático en SOC, copilotos de seguridad
│   └── Análisis automatizado de vulnerabilidades y malware
├── [+] Seguridad frente a la IA ofensiva (deepfakes, phishing generado, malware asistido)
├── [+] Gobernanza, alineación y evaluación de modelos (AI Safety, red teaming de capacidades peligrosas)
├── Marcos: MITRE ATLAS, NIST AI RMF, ISO/IEC 42001, EU AI Act, Google SAIF
├── Roles: AI Security Engineer, AI Red Teamer, ML Security Researcher, AI Governance Lead
└── Certs: {Cursos introductorios (SANS SEC495, AI Security Essentials) → AIGP (IAPP)
           → ISO 42001 Lead Implementer/Auditor · campo joven: portafolio y research pesan más}

[+] RAMAS HERMANAS QUE FALTABAN
├── PRIVACIDAD E INGENIERÍA DE PRIVACIDAD (privacy by design, anonimización, privacidad diferencial)
│   └── Certs: {CIPT, CIPP, CIPM, CDPSE}
├── RESILIENCIA Y CONTINUIDAD DE NEGOCIO (BCP, DRP, crisis)
│   └── Certs: {CBCI → CBCP → MBCP}
├── SEGURIDAD DE INFRAESTRUCTURAS CRÍTICAS Y OT (energía, agua, manufactura)
│   └── Certs: {ISA/IEC 62443 Fundamentals → 62443 Expert, GICSP, GRID, GCIP}
├── PREVENCIÓN DE FRAUDE Y DELITOS FINANCIEROS (antifraude, AML, KYC)
│   └── Certs: {CFE (ACFE), CAMS (ACAMS)}
└── CIBERDEFENSA Y OPERACIONES DE INFORMACIÓN (militar, estatal)
    └── Formación en escuelas de ciberdefensa + habilitaciones de seguridad
```
