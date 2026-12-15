---
title: "Ciberseguridad e Informática"
description: "La rama principal: de criptografía a GRC, con roles y certificaciones."
sidebar:
  order: 2
---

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
