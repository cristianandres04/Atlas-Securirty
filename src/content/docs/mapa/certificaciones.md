---
title: "Rutas de certificación"
description: "Certificaciones por escalón y una ruta sugerida desde Ingeniería de Software."
sidebar:
  order: 8
---

Las certificaciones se dividen en cuatro escalones; las de élite de gestión (CISSP, CISM, CISA) exigen años de experiencia comprobada, mientras que las técnicas (OSCP, OSEP, GIAC) exigen pasar un examen práctico duro. Los precios y requisitos cambian cada año, así que confírmalos en la página del emisor antes de pagar.

| Escalón | Generales / gestión | Ofensivas | Defensivas | Nube e infraestructura | Requisito típico |
| --- | --- | --- | --- | --- | --- |
| Entrada | ISC2 CC, CompTIA Security+, ISO 27001 Foundation | eJPT, PJPT, CompTIA PenTest+ | BTL1, CompTIA CySA+, SC-200, CCD | Network+, CCNA, AWS Cloud Practitioner, AZ-900 | Ninguno; ideal en el primer año |
| Intermedio | CRISC, CDPSE, ISO 27001 Lead Implementer/Auditor | CPTS, PNPT, eCPPT, CRTP, BSCP | GCIH, GCIA, BTL2, Splunk ES | AWS Security Specialty, AZ-500, CKS, CCSK, PCNSE | 1 a 3 años de práctica |
| Avanzado | CISA, CISM, CCSP, CSSLP | OSCP, OSWE, OSED, CRTO, CRTE, GPEN, GXPN | GCFA, GREM, GNFA, GCTI, OSDA | CCNP Security, GICSP, GCLD | 3 a 5 años; CISA/CISM piden 5 años de experiencia en el dominio |
| Élite | CISSP y sus concentraciones (ISSAP, ISSEP, ISSMP), CGEIT, CCISO | OSEP, OSEE, OSCE³, CRTL, CREST CCT/CCSAS | GSE, CREST CCHIA | CCIE Security, SABSA | CISSP pide 5 años en 2 de sus 8 dominios (o 4 con título universitario); sin ellos se obtiene como Associate of ISC2 |

## Ruta sugerida para alguien que sale de Ingeniería de Software sin experiencia laboral

1. **Meses 0 a 6:** ISC2 CC (examen sin costo en muchas campañas) o CompTIA Security+, y en paralelo laboratorios en TryHackMe o Hack The Box Academy. Si te inclinas a defensa, BTL1; si a ofensiva, eJPT.
2. **Meses 6 a 18:** una certificación de nube (AZ-900 → AZ-500 o AWS) porque tu base de software encaja directo con Cloud y DevSecOps, más un portafolio en GitHub (reglas de detección, writeups de máquinas, un pipeline con Semgrep y Trivy).
3. **Años 2 a 3:** una certificación práctica de peso según la rama elegida: OSCP o CPTS (ofensiva), GCIH o BTL2 (defensiva), BSCP u OSWE (AppSec).
4. **Años 5 en adelante:** CISSP, CISM o CISA cuando ya tengas la experiencia que exigen, si apuntas a arquitectura, gestión o auditoría.

En Colombia y Latinoamérica, Security+, CEH (de EC-Council, todavía muy pedida en licitaciones aunque menos valorada técnicamente), ISO 27001 Lead Auditor y CISSP aparecen mucho en ofertas de banca y sector público.
