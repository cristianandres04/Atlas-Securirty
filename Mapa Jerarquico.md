# Gran mapa jerárquico de la seguridad de la información

Dec 15, 2026 @Cristian

## Cómo leer el mapa

El mapa amplía tu estructura de 5 niveles a 6: se añade un **Nivel 3.5 (sub-especialidades técnicas y roles)** entre las especialidades y las certificaciones, porque ahí vive el trabajo diario real.

| Nivel | Qué representa | Pregunta que responde |
| --- | --- | --- |
| 0 · Bases académicas | Carreras y ciencias de las que sale el conocimiento | ¿De dónde viene el fundamento? |
| 1 · Disciplina madre | Seguridad de la Información + gestión de riesgo + defensa nacional | ¿Qué se protege y por qué? |
| 2 · Ramas hermanas | Grandes dominios que comparten la tríada CIA (confidencialidad, integridad, disponibilidad) | ¿En qué terreno se protege? |
| 3 · Especialidades | Áreas profesionales dentro de cada rama | ¿Qué tipo de trabajo es? |
| 3.5 · Sub-especialidades y roles | Nichos técnicos y cargos concretos | ¿Qué hace la persona el lunes por la mañana? |
| 4 · Certificaciones | Credenciales de entrada, intermedias, avanzadas y élite | ¿Cómo se demuestra la competencia? |

Convenciones del árbol: `├──` hijo, `└──` último hijo, `[+]` elemento que **no estaba** en tu estructura original, `⇄` conexión fuerte con otra rama, y las certificaciones van como `{Entrada → Intermedia → Avanzada → Élite}`.

## Mapa jerárquico completo

El árbol va de la base académica hasta la certificación; cada rama del Nivel 2 baja a sus especialidades, roles y credenciales. La rama de Ciberseguridad e Informática está desarrollada al máximo porque concentra la mayoría de empleos técnicos.

### Niveles 0 y 1: fundamento y cima

```
NIVEL 0 · BASES ACADÉMICAS
├── Ingeniería de Sistemas / Software ......... ⇄ AppSec, DevSecOps, Cloud, IAM, GRC
├── Ciencias de la Computación ................ ⇄ Criptografía, Malware, Zero-Day, Seguridad en IA
├── Electrónica ............................... ⇄ Hardware, IoT/OT, Automotriz, Biomédica
├── Telecomunicaciones ........................ ⇄ COMSEC, Redes, 5G, Satélites, SIGINT
├── Matemáticas Puras ......................... ⇄ Criptografía, Criptoanálisis, PQC, Blockchain
├── Mecatrónica ............................... ⇄ OT/ICS, Robótica, Automotriz, Aeroespacial
├── Psicología / Criminología ................. ⇄ Factor Humano, Ingeniería Social, Insider Threat, CTI, Forense
├── Derecho ................................... ⇄ GRC, Privacidad, Forense legal, Ciberdiplomacia
├── Física (incl. Cuántica) ................... ⇄ QKD, PQC, Side-channel, TEMPEST, Hardware
├── [+] Estadística / Ciencia de Datos ........ ⇄ Detección, UEBA, Riesgo cuantitativo, Seguridad en IA
├── [+] Administración / Economía ............. ⇄ GRC, Riesgo (FAIR), CISO, Seguros ciber
├── [+] Relaciones Internacionales / Ciencia Política ⇄ Defensa nacional, Ciberdiplomacia, CTI geopolítica
├── [+] Ingeniería Industrial / Calidad ....... ⇄ Continuidad de negocio, ISO, Seguridad de procesos
├── [+] Medicina / Ingeniería Biomédica ....... ⇄ Seguridad Biomédica, Bioseguridad digital
└── [+] Comunicación / Diseño UX .............. ⇄ Concienciación, Usable Security, Gestión de crisis

NIVEL 1 · DISCIPLINA MADRE (CIMA)
└── SEGURIDAD DE LA INFORMACIÓN
    ├── Principios: CIA (Confidencialidad, Integridad, Disponibilidad)
    │   + Autenticidad, No repudio, Responsabilidad (Accountability), Privacidad, Seguridad funcional (Safety)
    ├── Gestión de Riesgos Empresariales (ERM, ISO 31000, COSO ERM, NIST RMF, FAIR)
    ├── Gobierno corporativo de seguridad (Junta → CISO → programa de seguridad)
    ├── [+] Resiliencia Operacional y Continuidad de Negocio (ISO 22301, DORA)
    ├── [+] Privacidad y Protección de Datos (como disciplina paralela, no solo ley)
    └── Defensa y Seguridad Nacional
        ├── Ciberdefensa militar (Comandos Ciber, operaciones en el ciberespacio)
        ├── Inteligencia (SIGINT, HUMINT, OSINT, GEOINT, MASINT)
        ├── Protección de Infraestructuras Críticas (energía, agua, finanzas, salud, transporte)
        ├── [+] Contrainteligencia y seguridad de información clasificada
        └── [+] Ciberdiplomacia, normas internacionales y guerra de información
```

### Nivel 2 a 4: Ciberseguridad y Seguridad Informática (rama principal)

```
CIBERSEGURIDAD / SEGURIDAD INFORMÁTICA
│   Ciberseguridad = proteger el ciberespacio de una organización frente a adversarios.
│   Seguridad Informática = proteger sistemas, datos y equipos concretos. En la práctica se solapan.
│
├── 3.1 CRIPTOGRAFÍA Y CIFRADO
│   ├── Criptografía simétrica (AES, ChaCha20, modos GCM/CTR/XTS)
│   ├── Criptografía asimétrica (RSA, ECC, Diffie-Hellman, firmas digitales)
│   ├── Funciones hash y MAC (SHA-2, SHA-3, BLAKE3, HMAC)
│   ├── Protocolos (TLS 1.3, SSH, IPsec, Signal, WireGuard, Kerberos)
│   ├── PKI y gestión de certificados (CA, CRL, OCSP, Certificate Transparency)
│   ├── Gestión de llaves (KMS, HSM, rotación, custodia, cripto-agilidad)
│   ├── [+] Criptografía post-cuántica (ML-KEM/Kyber, ML-DSA/Dilithium, SLH-DSA, migración PQC)
│   ├── [+] Criptografía avanzada (pruebas de conocimiento cero, cifrado homomórfico, MPC)
│   ├── [+] Criptoanálisis (diferencial, lineal, ataques a implementaciones)
│   ├── [+] Ataques de canal lateral (tiempo, potencia, electromagnético, cachés) ⇄ Hardware
│   ├── Esteganografía y estegoanálisis
│   ├── Roles: Criptógrafo, Ingeniero de PKI, Ingeniero de HSM/KMS, Auditor criptográfico
│   └── Certs: {CompTIA Security+ → (ISC)² CISSP dominio 3 → cursos académicos (Coursera Crypto I/II)
│              → Thales/Entrust HSM vendor certs · No hay cert élite dominante: aquí manda el posgrado}
│
├── 3.2 SEGURIDAD OFENSIVA (RED TEAM)
│   ├── Pentesting de infraestructura (red interna/externa, Active Directory)
│   ├── Pentesting de aplicaciones web y APIs (OWASP Top 10, OWASP API Top 10)
│   ├── Pentesting móvil (Android, iOS; OWASP MASVS)
│   ├── Pentesting de nube (AWS, Azure, GCP, Kubernetes)
│   ├── [+] Pentesting inalámbrico (Wi-Fi, Bluetooth/BLE, RFID/NFC, SDR)
│   ├── [+] Pentesting de IoT / embebidos / hardware ⇄ Hardware
│   ├── [+] Pentesting OT/ICS (Modbus, DNP3, S7) ⇄ Infraestructura
│   ├── Red Teaming / Emulación de adversarios (TTPs de MITRE ATT&CK, C2, evasión de EDR)
│   ├── [+] Ingeniería social (phishing, vishing, pretexting, intrusión física) ⇄ Factor Humano, Física
│   ├── [+] Desarrollo de exploits y de herramientas ofensivas (malleable C2, loaders)
│   ├── [+] Bug Bounty / Investigación independiente
│   ├── [+] Red Teaming de IA (prompt injection, jailbreaks, extracción de modelos) ⇄ Seguridad en IA
│   ├── [+] TIBER-EU / CBEST / iCAST (red teaming regulado para banca)
│   ├── Roles: Pentester, Red Team Operator, Red Team Lead, Exploit Developer, Bug Hunter,
│   │          Social Engineer, Physical Penetration Tester
│   └── Certs: {eJPT, PJPT, CompTIA PenTest+ → eCPPT, PNPT, CPTS (HTB), CRTP
│              → OSCP, OSWA, OSWP, CRTO, CRTE, BSCP (Burp), GPEN, GWAPT
│              → OSEP, OSWE, OSED, CRTL, GXPN → OSEE, OSCE³, CREST CCT/CCSAS}
│
├── 3.3 SEGURIDAD DEFENSIVA (BLUE TEAM)
│   ├── Security Operations Center (SOC) — niveles L1 (triaje), L2 (investigación), L3 (experto)
│   ├── Detection Engineering (reglas Sigma, YARA, KQL/SPL, detecciones como código)
│   ├── Threat Hunting (basado en hipótesis, en TTPs, en anomalías)
│   ├── Respuesta a Incidentes (DFIR: preparación, detección, contención, erradicación, recuperación, lecciones)
│   ├── Monitoreo de red (NSM: IDS/IPS, NetFlow, captura de paquetes)
│   ├── Seguridad de endpoints (EDR/XDR, hardening, control de aplicaciones)
│   ├── Gestión de vulnerabilidades (escaneo, priorización CVSS/EPSS/KEV, parcheo)
│   ├── [+] Security Engineering / Arquitectura defensiva (SIEM, SOAR, segmentación)
│   ├── [+] SOAR y automatización de seguridad (playbooks, Python, APIs)
│   ├── [+] Deception / Ciberengaño (honeypots, honeytokens, canary tokens)
│   ├── [+] Seguridad de correo electrónico (SPF, DKIM, DMARC, sandboxing)
│   ├── [+] Prevención de fuga de datos (DLP) y clasificación de información
│   ├── [+] Gestión de superficie de ataque externa (EASM) y CTEM
│   ├── Roles: Analista SOC L1/L2/L3, Detection Engineer, Threat Hunter, Incident Responder,
│   │          Security Engineer, Vulnerability Analyst, SOC Manager
│   └── Certs: {BTL1, CompTIA CySA+, Security Blue Team, CCD (CyberDefenders), SC-200 (Microsoft)
│              → BTL2, GCIH, GCIA, GMON, Splunk Core/ES Admin, eCTHP, OSDA
│              → GCFA, GNFA, GDAT, GSOM → GSE (GIAC Security Expert), CREST CRT/CCHIA}
│
├── 3.4 PURPLE TEAM
│   ├── Emulación colaborativa: el Red ejecuta una TTP, el Blue mide si la detecta
│   ├── Breach and Attack Simulation (BAS) y validación continua de controles
│   ├── Mapeo de cobertura contra MITRE ATT&CK y D3FEND
│   ├── Roles: Purple Team Engineer, Adversary Emulation Engineer, Detection Validation Lead
│   └── Certs: {SANS SEC599 / GDAT → SEC699 (Purple Team avanzado) → combinación OSCP + GCIH/GCFA}
│
├── 3.5 INFRAESTRUCTURA, REDES Y NUBE
│   ├── Seguridad de redes (firewalls NGFW, VPN, NAC, segmentación, microsegmentación, DNS seguro)
│   ├── Zero Trust (NIST SP 800-207: "nunca confíes, siempre verifica"; ZTNA, SASE, SSE)
│   ├── Seguridad en la nube
│   │   ├── Arquitectura segura en AWS / Azure / GCP (landing zones, Well-Architected)
│   │   ├── CSPM, CWPP, CIEM, CNAPP (postura, cargas, permisos, plataforma unificada)
│   │   ├── Seguridad de contenedores y Kubernetes (imágenes, RBAC, admission controllers, runtime)
│   │   └── [+] Seguridad serverless y de SaaS (SSPM)
│   ├── Seguridad de sistemas operativos (hardening Windows/Linux/macOS, CIS Benchmarks)
│   ├── [+] Seguridad de Active Directory / Entra ID (tiering, tier 0, ataques Kerberos)
│   ├── IoT (dispositivos conectados, firmware, protocolos MQTT/CoAP/Zigbee)
│   ├── OT / ICS / SCADA (IEC 62443, modelo Purdue, PLC, HMI) ⇄ Mecatrónica, Infraestructura crítica
│   ├── [+] Seguridad 5G / redes móviles / satelitales ⇄ COMSEC
│   ├── [+] Seguridad de virtualización y centro de datos
│   ├── [+] Backups inmutables y resiliencia ante ransomware
│   ├── Roles: Network Security Engineer, Cloud Security Engineer/Architect, Zero Trust Architect,
│   │          OT Security Engineer, Kubernetes Security Engineer, Security Architect
│   └── Certs: {Network+, CCNA, Fortinet NSE 1-4, AWS Cloud Practitioner, AZ-900
│              → CCNP Security, PCNSE, AWS Security Specialty, AZ-500, Google PCSE, CKS, CCSK, GICSP
│              → CCSP, GCLD/GPCS, GRID, GCIP, CCIE Security → SABSA, TOGAF + CISSP-ISSAP}
│
├── 3.6 APPSEC Y DEVSECOPS
│   ├── Desarrollo seguro (SSDLC, OWASP SAMM, BSIMM, NIST SSDF)
│   ├── Modelado de amenazas (STRIDE, PASTA, LINDDUN, attack trees)
│   ├── Revisión de código seguro (manual y automatizada)
│   ├── Pruebas: SAST, DAST, IAST, RASP, fuzzing
│   ├── Seguridad de la cadena de suministro de software (SCA, SBOM, SLSA, firma con Sigstore)
│   ├── Seguridad de APIs (autenticación, rate limiting, BOLA/IDOR)
│   ├── Seguridad de pipelines CI/CD y de secretos
│   ├── Infraestructura como código segura (Terraform, políticas como código)
│   ├── [+] Seguridad de aplicaciones móviles (MASVS, MASTG)
│   ├── [+] Product Security / PSIRT (gestión de vulnerabilidades del producto que vende la empresa)
│   ├── [+] Security Champions (programa para que cada equipo de desarrollo tenga un referente)
│   ├── Roles: AppSec Engineer, DevSecOps Engineer, Product Security Engineer, Secure Code Reviewer,
│   │          Security Champion, Software Supply Chain Engineer
│   └── Certs: {ISC2 CC, eWPT, CDP (Practical DevSecOps), GitHub Advanced Security
│              → CSSLP, GWEB, OSWE, CASE, CDE, BSCP → OSWE + OSCE³, GIAC GCSA}
│
├── 3.7 IDENTIDAD Y ACCESO (IAM / PAM)
│   ├── Gestión de identidades (ciclo de vida joiner-mover-leaver, aprovisionamiento SCIM)
│   ├── Autenticación (MFA, passkeys/FIDO2/WebAuthn, autenticación sin contraseña)
│   ├── Federación y SSO (SAML 2.0, OAuth 2.0, OpenID Connect)
│   ├── Autorización (RBAC, ABAC, ReBAC, políticas con OPA/Cedar)
│   ├── PAM: acceso privilegiado (bóvedas, sesiones grabadas, Just-In-Time)
│   ├── IGA: gobierno de identidades (certificaciones de acceso, segregación de funciones)
│   ├── [+] CIAM: identidad de clientes
│   ├── [+] Identidades de máquina y de cargas (certificados, SPIFFE, cuentas de servicio)
│   ├── [+] ITDR: detección y respuesta a amenazas de identidad
│   ├── [+] Identidad descentralizada (DID, credenciales verificables) ⇄ Blockchain
│   ├── Roles: IAM Engineer, IAM Architect, PAM Engineer, IGA Analyst, Identity Security Analyst
│   └── Certs: {SC-300, Okta Certified Professional → CyberArk Defender/Sentry, SailPoint IdentityNow,
│              Okta Administrator/Consultant → CyberArk Guardian, CIMP/CIST (IDPro) → CISSP con foco IAM}
│
├── 3.8 INVESTIGACIÓN E INTELIGENCIA
│   ├── Forense digital
│   │   ├── Forense de disco y sistemas de archivos (NTFS, ext4, APFS)
│   │   ├── Forense de memoria (RAM)
│   │   ├── Forense de red
│   │   ├── Forense móvil (Android, iOS)
│   │   ├── [+] Forense en la nube y de contenedores
│   │   └── [+] eDiscovery y cadena de custodia ⇄ Derecho
│   ├── Análisis de malware
│   │   ├── Estático (desensamblado, strings, firmas)
│   │   ├── Dinámico (sandbox, monitoreo de comportamiento)
│   │   └── Ingeniería inversa (x86/x64/ARM, desofuscación, unpacking)
│   ├── Cyber Threat Intelligence (CTI)
│   │   ├── Estratégica (tendencias, riesgo geopolítico) ⇄ Relaciones Internacionales
│   │   ├── Operacional (campañas, actores)
│   │   ├── Táctica (TTPs) y técnica (IOCs)
│   │   ├── [+] OSINT y monitoreo de dark web
│   │   └── [+] Inteligencia de fraude y de marca (phishing de marca, dominios falsos)
│   ├── Zero-Day / Vulnerability Research (fuzzing, análisis de parches, explotación de kernel/navegador)
│   ├── [+] Divulgación coordinada de vulnerabilidades (CVD, CNA, CVE)
│   ├── Roles: Forensic Analyst, Malware Analyst, Reverse Engineer, CTI Analyst, OSINT Analyst,
│   │          Vulnerability Researcher, Exploit Researcher
│   └── Certs: {CHFI, eCDFP, eCMAP, Arsenal/Magnet ACE → GCFE, GCFA, GREM, GCTI, GOSI, CCE, EnCE
│              → GNFA, GASF (móvil), FOR610/710 → OSEE, GSE, CREST CCHIA/CCTIM}
│
├── 3.9 SEGURIDAD EN BLOCKCHAIN / WEB3
│   ├── Auditoría de contratos inteligentes (Solidity, Rust/Solana, Move)
│   ├── Seguridad DeFi (ataques de reentrada, manipulación de oráculos, flash loans, MEV)
│   ├── Seguridad de puentes cross-chain y de consenso
│   ├── Custodia y wallets (MPC, multisig, seed phrases, hardware wallets)
│   ├── Forense on-chain y rastreo de fondos (análisis de grafos de transacciones)
│   ├── Verificación formal de contratos ⇄ Matemáticas
│   ├── Roles: Smart Contract Auditor, Web3 Security Researcher, Blockchain Forensic Analyst
│   └── Certs: {Certificaciones de plataforma (Chainalysis CRC/CRIS) → concursos de auditoría
│              (Code4rena, Sherlock, Cantina) · aquí la reputación pública pesa más que la credencial}
│
├── 3.10 GRC Y LEYES (Gobierno, Riesgo y Cumplimiento)
│   ├── Gobierno: políticas, estándares, procedimientos, métricas, comité de seguridad
│   ├── Marcos: ISO/IEC 27001/27002, NIST CSF 2.0, NIST SP 800-53, CIS Controls, COBIT
│   ├── Gestión de riesgo cibernético (cualitativo, cuantitativo con FAIR)
│   ├── Cumplimiento sectorial: PCI DSS, SOC 2, HIPAA, SOX, DORA, NIS2, SWIFT CSP
│   ├── Privacidad: GDPR, Ley 1581 de 2012 (Colombia), LGPD, CCPA; DPO, evaluaciones de impacto (DPIA)
│   ├── Auditoría de TI y de seguridad (interna, externa, de certificación)
│   ├── Gestión de riesgo de terceros (TPRM) y de proveedores
│   ├── [+] Continuidad de negocio y recuperación ante desastres (BCP/DRP, ISO 22301)
│   ├── [+] Regulación de IA (EU AI Act, ISO/IEC 42001, NIST AI RMF) ⇄ Seguridad en IA
│   ├── [+] Ciberseguros y gestión financiera del riesgo
│   ├── [+] Concienciación y cultura de seguridad ⇄ Factor Humano
│   ├── Roles: GRC Analyst, Risk Analyst, IT Auditor, Compliance Officer, DPO, BC/DR Manager,
│   │          Security Program Manager, CISO, vCISO
│   └── Certs: {ISO 27001 Foundation, CompTIA Security+, ISC2 CC → ISO 27001 Lead Implementer/Auditor,
│              CRISC, CDPSE, CIPP/E, CIPM, CGRC (antes CAP) → CISA, CISM, CISSP, CBCP
│              → CGEIT, CCISO, CISSP-ISSMP}
│
└── 3.11 [+] ROLES TRANSVERSALES QUE NO ENCAJAN EN UNA SOLA ESPECIALIDAD
    ├── Arquitecto de Seguridad Empresarial (SABSA, TOGAF)
    ├── Security Consultant / Advisor
    ├── Ingeniero de Seguridad de Datos (cifrado de bases de datos, tokenización, DSPM)
    ├── Investigador académico de seguridad
    ├── Instructor / Formador / Creador de laboratorios (CTF, cyber ranges)
    ├── Security Sales Engineer / Pre-venta técnica
    ├── Ingeniero de Detección de Fraude (banca, e-commerce, pagos)
    ├── Trust & Safety (abuso de plataforma, cuentas falsas, desinformación)
    └── Liderazgo: Security Manager → Director → CISO → CSO / CRO
```

### Nivel 2 a 4: las demás ramas hermanas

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

## Dominios y roles que se añadieron

Tu estructura ya cubría el núcleo; lo que faltaba son sobre todo campos que crecieron entre 2020 y 2026 y ramas no técnicas que mueven mucho empleo.

| Añadido | Nivel | Por qué importa hoy |
| --- | --- | --- |
| Privacidad e ingeniería de privacidad | 2 | Es una profesión propia (DPO, privacy engineer), con leyes en casi todos los países, incluida la Ley 1581 en Colombia |
| Resiliencia y continuidad de negocio | 1 y 2 | Tras el ransomware masivo, "recuperarse" pesa tanto como "prevenir"; DORA lo exige a la banca europea |
| Infraestructuras críticas y OT | 2 | Energía, agua y manufactura tienen estándares propios (IEC 62443) y alta demanda de perfiles |
| Fraude y delitos financieros | 2 | Banca y fintech contratan más analistas antifraude que pentesters |
| Ciberdefensa y operaciones de información | 2 | Separa lo militar/estatal de lo corporativo |
| Criptografía post-cuántica | 3.5 | Los estándares NIST (ML-KEM, ML-DSA) ya existen y las empresas están migrando |
| Seguridad de la cadena de suministro de software | 3.5 | SBOM y SLSA se volvieron requisito tras ataques como SolarWinds y XZ Utils |
| Detection Engineering y SOAR | 3.5 | El SOC moderno escribe detecciones como código y automatiza la respuesta |
| ITDR e identidades de máquina | 3.5 | La identidad es hoy el perímetro principal; hay más identidades de máquina que humanas |
| Seguridad de agentes de IA y AI Red Teaming | 3.5 | Los agentes con acceso a herramientas abren una superficie de ataque nueva |
| Product Security / PSIRT | 3.5 | Las empresas que venden software o hardware responden por sus vulnerabilidades |
| Trust & Safety | 3.11 | Plataformas grandes tienen equipos enteros contra abuso y cuentas falsas |
| Bases académicas extra | 0 | Estadística, administración, relaciones internacionales, ingeniería industrial, medicina y UX alimentan ramas reales |

Con esto el mapa cubre prácticamente todos los roles que aparecen en marcos de fuerza laboral como el NICE Framework (NIST SP 800-181) y el ECSF europeo, que conviene usar como referencia oficial de roles.

## Conexiones entre bases académicas y ramas

Ninguna carrera alimenta una sola rama: cada base aporta un tipo de pensamiento que aparece en varias especialidades a la vez. Para alguien de Ingeniería de Software, las puertas más directas son AppSec/DevSecOps, Cloud e IAM; las más lejanas, Hardware y COMSEC.

| Base académica | Qué aporta | Ramas donde pesa más | Conocimiento clave que se lleva |
| --- | --- | --- | --- |
| Ingeniería de Sistemas / Software | Construir y operar sistemas | AppSec, DevSecOps, Cloud, IAM, SOC, GRC técnico | Programación, bases de datos, redes, arquitectura, ciclo de vida de software |
| Ciencias de la Computación | Entender los sistemas por dentro | Criptografía, malware, investigación de vulnerabilidades, IA | Sistemas operativos, compiladores, algoritmos, teoría de la computación |
| Electrónica | Circuitos y señales | Hardware, IoT, automotriz, biomédica | Microcontroladores, buses (I2C, SPI, CAN), osciloscopios, firmware |
| Telecomunicaciones | Transmisión de información | COMSEC, redes, 5G, satélites | Modulación, RF, protocolos, teoría de la información |
| Matemáticas Puras | Prueba y estructura | Criptografía, criptoanálisis, PQC, verificación formal | Teoría de números, álgebra abstracta, retículos, probabilidad |
| Mecatrónica | Sistemas físicos controlados por software | OT/ICS, robótica, automotriz, aeroespacial | PLC, control, sensores, seguridad funcional |
| Psicología / Criminología | Comportamiento humano y del delincuente | Factor humano, ingeniería social, insider threat, CTI | Sesgos cognitivos, motivación, perfilado, victimología |
| Derecho | Marco legal y prueba | GRC, privacidad, forense, ciberdiplomacia | Delitos informáticos (Ley 1273 de 2009 en Colombia), protección de datos, cadena de custodia |
| Física / Física Cuántica | Leyes de la materia y la energía | PQC, QKD, canal lateral, TEMPEST | Mecánica cuántica, electromagnetismo, ruido y medición |
| Estadística / Ciencia de Datos | Patrones en datos | Detección, UEBA, riesgo cuantitativo, IA | Inferencia, aprendizaje automático, series de tiempo |
| Administración / Economía | Valor y decisiones | GRC, riesgo, CISO, seguros | Finanzas, gestión de proyectos, análisis costo-beneficio |
| Relaciones Internacionales | Estados y conflicto | Defensa nacional, CTI estratégica | Geopolítica, derecho internacional, inteligencia |

La regla práctica: las bases "duras" (matemáticas, física, electrónica) llevan a nichos profundos con pocas plazas y alta barrera; las bases de sistemas y software llevan a las ramas con más volumen de empleo; las bases humanas y legales llevan a GRC, privacidad y factor humano, donde suele haber menos competencia técnica.

## Cómo interactúan las ramas en una organización real

En una organización las ramas no trabajan por turnos sino en un ciclo continuo: GRC decide qué proteger y con cuánto dinero, Arquitectura e Ingeniería construyen los controles, Blue Team los vigila, Red y Purple Team los ponen a prueba, Inteligencia aporta lo que hace el adversario, y cada incidente o hallazgo vuelve a GRC como riesgo actualizado.

### Organigrama típico de seguridad en una empresa mediana o grande

```
Junta directiva / Comité de riesgos
└── CEO
    ├── CIO / CTO ───────────── Ingeniería, TI, Desarrollo, Nube  (dueños de los sistemas)
    ├── CRO / Riesgo ────────── Riesgo empresarial, Cumplimiento, Auditoría interna (independiente)
    ├── DPO / Legal ─────────── Privacidad, contratos, regulación
    └── CISO
        ├── GRC: políticas, riesgo, cumplimiento, terceros, concienciación
        ├── Arquitectura de seguridad: Zero Trust, nube, criptografía, revisión de diseños
        ├── Ingeniería de seguridad: IAM/PAM, red, endpoints, plataformas SIEM/SOAR
        ├── Seguridad de producto: AppSec, DevSecOps, PSIRT, Security Champions
        ├── Operaciones de seguridad: SOC, Detection Engineering, Threat Hunting, DFIR
        ├── Offensive Security: pentesting interno, Red Team, Purple Team, bug bounty
        ├── Threat Intelligence: CTI, OSINT, monitoreo de marca y dark web
        └── (en industria) Seguridad OT, Seguridad física, Seguridad de IA
```

En empresas pequeñas una sola persona cubre varias cajas, y muchas funciones (SOC, pentesting, forense) se contratan a un proveedor externo (MSSP, MDR).

### Escenario completo: ransomware en un hospital

Este caso toca casi todas las ramas del mapa. Sigue las fases de respuesta a incidentes del NIST SP 800-61.

1. **Antes del incidente (prevención y preparación)**
   1. GRC ya evaluó el riesgo de ransomware con FAIR y justificó ante la junta un presupuesto para backups inmutables y EDR.
   2. Arquitectura diseñó la red clínica segmentada: los equipos médicos (Seguridad Biomédica) viven en una VLAN separada de la red administrativa.
   3. IAM implementó MFA resistente a phishing y PAM para las cuentas de administrador del dominio.
   4. Factor Humano hizo simulaciones de phishing con el personal médico.
   5. CTI alertó semanas antes de que un grupo de ransomware estaba atacando hospitales en la región, con sus TTPs.
   6. Purple Team emuló esas TTPs y descubrió que el SOC no detectaba el volcado de credenciales con una técnica concreta; Detection Engineering escribió la regla que faltaba.
2. **Detección**
   1. Un empleado abre un adjunto malicioso. El EDR bloquea parte del ataque, pero el atacante logra un acceso inicial.
   2. La regla nueva de Detection Engineering dispara una alerta en el SIEM; el analista SOC L1 la triaja y la escala a L2.
   3. Threat Hunting busca movimiento lateral en otros equipos y encuentra dos más comprometidos.
3. **Contención**
   1. DFIR aísla los equipos desde el EDR y bloquea la cuenta comprometida; IAM revoca sesiones y tokens.
   2. Redes corta la comunicación con el servidor de comando y control (C2) en el firewall y el DNS.
   3. OPSEC entra en juego: la coordinación se hace por un canal alterno, porque el correo corporativo puede estar vigilado por el atacante.
4. **Erradicación y análisis**
   1. Forense captura memoria y disco preservando la cadena de custodia (por si hay proceso judicial).
   2. Análisis de Malware hace ingeniería inversa del loader y extrae nuevos indicadores (IOCs) que vuelven al SOC y a CTI.
   3. Si el atacante usó una vulnerabilidad desconocida, Investigación de Vulnerabilidades la analiza y PSIRT o el fabricante coordinan el parche.
5. **Recuperación**
   1. Infraestructura restaura desde los backups inmutables; Continuidad de Negocio activa procedimientos manuales para urgencias mientras tanto.
   2. Seguridad Física y Ambiental garantiza que el centro de datos y la sala de servidores no fueron un vector.
6. **Obligaciones y comunicación**
   1. Legal y el DPO evalúan si hubo fuga de datos de pacientes y notifican a la autoridad de protección de datos (en Colombia, la Superintendencia de Industria y Comercio) y a los afectados.
   2. Gestión de crisis coordina la comunicación pública; Ciberseguros gestiona la póliza.
   3. Si hay impacto en servicios esenciales, se reporta al CSIRT o CERT nacional (en Colombia, ColCERT).
7. **Lecciones aprendidas**
   1. GRC actualiza el registro de riesgos y las políticas.
   2. AppSec y DevSecOps corrigen la causa raíz si estaba en software propio.
   3. Red Team incorpora el ataque real a su próximo ejercicio, y el ciclo vuelve a empezar.

### Las cinco conexiones más fuertes

| Conexión | Qué fluye entre ellas |
| --- | --- |
| CTI → Purple Team → Detection Engineering | Lo que hace el adversario se convierte en pruebas y luego en reglas de detección |
| Red Team → Blue Team → GRC | Hallazgos ofensivos se vuelven brechas de control y luego riesgos con dueño y presupuesto |
| AppSec ↔ DevSecOps ↔ Cloud | El código, la tubería que lo despliega y la nube donde corre se aseguran juntos |
| IAM ↔ Zero Trust ↔ SOC | La identidad decide quién entra; el SOC vigila cómo se usa |
| Forense ↔ Derecho ↔ GRC | La evidencia técnica sostiene decisiones legales y regulatorias |

## Herramientas y tecnologías dominantes por bloque

En cada bloque conviene dominar primero la opción gratuita o de código abierto (para practicar en casa) y conocer las comerciales que piden las ofertas de empleo. El mercado de productos cambia rápido por compras entre empresas, así que verifica los nombres comerciales cuando prepares una entrevista.

| Bloque | Abiertas / gratuitas para practicar | Comerciales frecuentes en empleos | Lenguajes y bases técnicas |
| --- | --- | --- | --- |
| Criptografía | OpenSSL, libsodium, CyberChef, Hashcat, John the Ripper, SageMath | HSM Thales Luna, Entrust nShield, AWS KMS, Azure Key Vault, HashiCorp Vault | Python, C, Rust, matemáticas discretas |
| Red Team / Pentesting | Kali Linux, Nmap, Burp Suite Community, Metasploit, Impacket, NetExec, BloodHound CE, Sliver, Havoc, Responder, ffuf, sqlmap | Burp Suite Pro, Cobalt Strike, Brute Ratel, Nessus | Python, PowerShell, Bash, C/C#, ensamblador para exploits |
| Blue Team / SOC | Wazuh, Security Onion, Elastic Stack, Suricata, Zeek, Sysmon, Velociraptor, Sigma, YARA, TheHive, MISP | Splunk, Microsoft Sentinel, CrowdStrike Falcon, Microsoft Defender XDR, SentinelOne, Palo Alto Cortex XSIAM, Google SecOps | KQL, SPL, Python, expresiones regulares |
| Purple Team | Atomic Red Team, MITRE Caldera, VECTR, ATT&CK Navigator | AttackIQ, SafeBreach, Picus, Cymulate | YAML, Python, ATT&CK |
| Redes y Zero Trust | pfSense/OPNsense, Wireshark, tcpdump, WireGuard, GNS3, Packet Tracer | Palo Alto, Fortinet, Cisco, Check Point, Zscaler, Cloudflare One, Netskope | Modelo OSI/TCP-IP, enrutamiento, DNS, TLS |
| Nube y contenedores | Prowler, ScoutSuite, Trivy, kube-bench, Falco, Checkov, Pacu, CloudGoat | Wiz, Prisma Cloud, Microsoft Defender for Cloud, Orca, AWS GuardDuty/Security Hub | Terraform, YAML, Docker, Kubernetes, IAM de cada nube |
| AppSec / DevSecOps | Semgrep, OWASP ZAP, SonarQube Community, Trivy, Grype, Syft, Gitleaks, OWASP Dependency-Check, Sigstore | Snyk, Checkmarx, Veracode, GitHub Advanced Security, GitLab Ultimate, Black Duck | Los lenguajes del equipo (Java, Python, JavaScript/TypeScript, Go), CI/CD (GitHub Actions, GitLab CI) |
| IAM / PAM | Keycloak, FreeIPA, authentik, OPA | Microsoft Entra ID, Okta, Ping Identity, CyberArk, BeyondTrust, Delinea, SailPoint, Saviynt | SAML, OAuth 2.0, OIDC, LDAP, Kerberos |
| Forense | Autopsy, Volatility 3, KAPE, Eric Zimmerman Tools, Plaso, FTK Imager, Velociraptor | Magnet AXIOM, EnCase, Cellebrite, X-Ways | Sistemas de archivos, registro de Windows, líneas de tiempo |
| Malware y reversing | Ghidra, x64dbg, Radare2/Cutter, CAPA, PE-bear, CAPE Sandbox, REMnux, FLARE-VM | IDA Pro, Binary Ninja, ANY.RUN, Joe Sandbox | Ensamblador x86/x64/ARM, C, formato PE/ELF |
| CTI y OSINT | MISP, OpenCTI, Maltego CE, SpiderFoot, theHarvester, Shodan (básico) | Recorded Future, Mandiant Threat Intelligence, CrowdStrike Intel, Flashpoint | MITRE ATT&CK, STIX/TAXII, Diamond Model, Kill Chain |
| Investigación de vulnerabilidades | AFL++, libFuzzer, syzkaller, GDB + pwndbg, angr, Ghidra | IDA Pro, Binary Ninja | C/C++, ensamblador, internos de SO y navegadores |
| Blockchain / Web3 | Foundry, Hardhat, Slither, Mythril, Echidna, Medusa | Chainalysis, TRM Labs, Elliptic, Certora | Solidity, Rust, EVM |
| GRC y privacidad | Eramba, CISO Assistant, plantillas ISO 27001, NIST CSF | ServiceNow GRC/IRM, Archer, OneTrust, Vanta, Drata, Secureframe | Excel avanzado, redacción técnica, análisis de riesgo |
| OT / ICS | GRASSMARLIN, Wireshark con disectores industriales, OpenPLC, simuladores Modbus | Claroty, Nozomi Networks, Dragos, Microsoft Defender for IoT | Modbus, DNP3, IEC 61850, PLC, Purdue |
| Hardware y embebidos | ChipWhisperer, Bus Pirate, OpenOCD, Flipper Zero, binwalk, analizador lógico Saleae, JTAGulator | Riscure Inspector, equipos de laboratorio Keysight/Tektronix | C, ensamblador ARM, electrónica digital, ESP32 y similares |
| Automotriz | can-utils, SavvyCAN, ICSim, CANalyze | Vector CANoe, ETAS | CAN, UDS, AUTOSAR |
| Telecomunicaciones / RF | GNU Radio, HackRF, RTL-SDR, Aircrack-ng, Kismet, srsRAN, Open5GS | Rohde & Schwarz, Keysight, plataformas de seguridad de señalización | Procesamiento de señales, 3GPP, SS7/Diameter |
| Seguridad en IA | Garak, PyRIT, promptfoo, Adversarial Robustness Toolbox, ModelScan, Counterfit | Protect AI, HiddenLayer, Lakera, Robust Intelligence | Python, PyTorch, LLMs, MITRE ATLAS, OWASP LLM Top 10 |
| Seguridad física | Herramientas de lockpicking, Proxmark3 para RFID | Genetec, Milestone, Lenel S2, HID | Normas de control de acceso, CPTED |

Para practicar sin romper nada ni violar la ley, usa siempre laboratorios propios o plataformas autorizadas: TryHackMe, Hack The Box, PortSwigger Web Security Academy, CyberDefenders, Blue Team Labs Online, LetsDefend, OverTheWire, pwn.college, Damn Vulnerable DeFi y Ethernaut.

## Rutas de certificación por nivel

Las certificaciones se dividen en cuatro escalones; las de élite de gestión (CISSP, CISM, CISA) exigen años de experiencia comprobada, mientras que las técnicas (OSCP, OSEP, GIAC) exigen pasar un examen práctico duro. Los precios y requisitos cambian cada año, así que confírmalos en la página del emisor antes de pagar.

| Escalón | Generales / gestión | Ofensivas | Defensivas | Nube e infraestructura | Requisito típico |
| --- | --- | --- | --- | --- | --- |
| Entrada | ISC2 CC, CompTIA Security+, ISO 27001 Foundation | eJPT, PJPT, CompTIA PenTest+ | BTL1, CompTIA CySA+, SC-200, CCD | Network+, CCNA, AWS Cloud Practitioner, AZ-900 | Ninguno; ideal en el primer año |
| Intermedio | CRISC, CDPSE, ISO 27001 Lead Implementer/Auditor | CPTS, PNPT, eCPPT, CRTP, BSCP | GCIH, GCIA, BTL2, Splunk ES | AWS Security Specialty, AZ-500, CKS, CCSK, PCNSE | 1 a 3 años de práctica |
| Avanzado | CISA, CISM, CCSP, CSSLP | OSCP, OSWE, OSED, CRTO, CRTE, GPEN, GXPN | GCFA, GREM, GNFA, GCTI, OSDA | CCNP Security, GICSP, GCLD | 3 a 5 años; CISA/CISM piden 5 años de experiencia en el dominio |
| Élite | CISSP y sus concentraciones (ISSAP, ISSEP, ISSMP), CGEIT, CCISO | OSEP, OSEE, OSCE³, CRTL, CREST CCT/CCSAS | GSE, CREST CCHIA | CCIE Security, SABSA | CISSP pide 5 años en 2 de sus 8 dominios (o 4 con título universitario); sin ellos se obtiene como Associate of ISC2 |

### Ruta sugerida para alguien que sale de Ingeniería de Software sin experiencia laboral

1. **Meses 0 a 6:** ISC2 CC (examen sin costo en muchas campañas) o CompTIA Security+, y en paralelo laboratorios en TryHackMe o Hack The Box Academy. Si te inclinas a defensa, BTL1; si a ofensiva, eJPT.
2. **Meses 6 a 18:** una certificación de nube (AZ-900 → AZ-500 o AWS) porque tu base de software encaja directo con Cloud y DevSecOps, más un portafolio en GitHub (reglas de detección, writeups de máquinas, un pipeline con Semgrep y Trivy).
3. **Años 2 a 3:** una certificación práctica de peso según la rama elegida: OSCP o CPTS (ofensiva), GCIH o BTL2 (defensiva), BSCP u OSWE (AppSec).
4. **Años 5 en adelante:** CISSP, CISM o CISA cuando ya tengas la experiencia que exigen, si apuntas a arquitectura, gestión o auditoría.

En Colombia y Latinoamérica, Security+, CEH (de EC-Council, todavía muy pedida en licitaciones aunque menos valorada técnicamente), ISO 27001 Lead Auditor y CISSP aparecen mucho en ofertas de banca y sector público.

## Cómo seguir profundizando rama por rama

Cada rama se puede abrir con la misma plantilla de cinco capas, para que el estudio sea comparable entre ramas.

1. **Fundamentos:** qué conceptos de las bases académicas necesita (por ejemplo, para Blue Team: redes, sistemas operativos, logs).
2. **Mapa interno:** sus sub-ramas al detalle, con la terminología exacta.
3. **Herramientas y laboratorio:** qué instalar y qué ejercicios hacer en casa.
4. **Rol real:** un día típico, entregables, métricas con las que se evalúa el trabajo.
5. **Ruta de carrera:** certificaciones en orden, proyectos de portafolio y cargos de entrada.

