---
title: "Cómo interactúan las ramas"
description: "Organigrama de seguridad y un caso completo de ransomware en un hospital."
sidebar:
  order: 6
---

En una organización las ramas no trabajan por turnos sino en un ciclo continuo: GRC decide qué proteger y con cuánto dinero, Arquitectura e Ingeniería construyen los controles, Blue Team los vigila, Red y Purple Team los ponen a prueba, Inteligencia aporta lo que hace el adversario, y cada incidente o hallazgo vuelve a GRC como riesgo actualizado.

## Organigrama típico de seguridad en una empresa mediana o grande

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

## Escenario completo: ransomware en un hospital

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

## Las cinco conexiones más fuertes

| Conexión | Qué fluye entre ellas |
| --- | --- |
| CTI → Purple Team → Detection Engineering | Lo que hace el adversario se convierte en pruebas y luego en reglas de detección |
| Red Team → Blue Team → GRC | Hallazgos ofensivos se vuelven brechas de control y luego riesgos con dueño y presupuesto |
| AppSec ↔ DevSecOps ↔ Cloud | El código, la tubería que lo despliega y la nube donde corre se aseguran juntos |
| IAM ↔ Zero Trust ↔ SOC | La identidad decide quién entra; el SOC vigila cómo se usa |
| Forense ↔ Derecho ↔ GRC | La evidencia técnica sostiene decisiones legales y regulatorias |
