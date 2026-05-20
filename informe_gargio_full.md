# Informe completo — EMCO Chile 2023 (GARGIO)

Este documento compila las ocho secciones del informe.

## 01 Resumen ejecutivo

En 2023, el grupo de ransomware Rhysida atacó el Estado Mayor Conjunto de Chile (EMCO) y logró acceder de forma no autorizada a sistemas militares. El incidente comprometió cerca de 400.000 archivos confidenciales, incluidos datos personales de funcionarios, documentos de inteligencia y comunicaciones internas. La filtración demuestra un impacto relevante en la seguridad nacional, la privacidad de los afectados y la integridad de la infraestructura cibernética estatal.

El caso debe analizarse como un ataque que combina acceso indebido, interceptación de información y daño a la confidencialidad, especialmente por el carácter militar de los datos afectados. La brecha exige aplicar normativa chilena y estándares internacionales para evaluar sanciones, responsabilidades y protección de datos.

## 02 Marco normativo

El hackeo al EMCO Chile 2023 se enmarca en normas nacionales e internacionales que protegen sistemas informáticos, datos personales e inteligencia estatal.

- **Ley 21.459 (delitos informáticos Chile)**: aplica porque tipifica el acceso indebido a sistemas, la interceptación de datos y el daño informático, conductas evidentes en la intrusión de Rhysida al EMCO.
- **Ley 19.628 (protección de datos personales Chile)**: aplica porque la filtración incluyó datos personales y sensibles de funcionarios, lo que activa derechos ARCO y obligaciones de protección de datos.
- **Ley 19.974 (sistema de inteligencia del Estado)**: aplica por la protección de información e inteligencia estatal; el EMCO forma parte de la estructura de defensa y su vulneración afecta la seguridad nacional.
- **NIST Cybersecurity Framework (internacional)**: aplica como estándar de buenas prácticas para identificación, protección, detección y respuesta a incidentes, orientando la resiliencia del EMCO ante ciberataques.

Justificación concreta:
- La **Ley 21.459** se justifica con el hecho concreto de acceso no autorizado a los sistemas del EMCO y la exfiltración de archivos militares.
- La **Ley 19.628** se justifica por la filtración de datos personales de funcionarios, que obliga a reconocer derechos de acceso y rectificación.
- La **Ley 19.974** se justifica por el carácter de inteligencia estatal de los documentos comprometidos y la necesidad de proteger información estratégica.

## 03 Tipificación de delitos según Ley 21.459

El análisis de los hechos del hackeo al EMCO Chile 2023 se realiza con base en la Ley 21.459 de Chile, mapeando las acciones del atacante a los artículos correspondientes.

- **Artículo 2°: Acceso indebido a sistemas**
  - Descripción: acceder sin autorización a un sistema informático protegido.
  - Aplicación al caso: Rhysida obtuvo acceso no autorizado a los sistemas del EMCO y navegó en repositorios de archivos militares confidenciales.

- **Artículo 3°: Interceptación de datos**
  - Descripción: interceptar o extraer información de un sistema informático sin consentimiento.
  - Aplicación al caso: la extracción y filtración de cerca de 400.000 archivos militares constituye interceptación y exfiltración de datos.

- **Artículo 4°: Daño o alteración de datos**
  - Descripción: destruir, alterar, inutilizar o dañar datos o programas de un sistema informático.
  - Aplicación al caso: el uso de ransomware y la posible alteración o cifrado de archivos demuestra daño a la integridad de los datos del EMCO.

## 04 Comparación de marcos regulatorios

| Marco regulatorio | Alcance | Sanciones | Sujeto regulado | Aplicabilidad al caso |
| --- | --- | --- | --- | --- |
| **Ley 21.459 (Chile)** | Delitos informáticos en Chile, incluye acceso indebido, interceptación y daño a sistemas. | Sanciones penales y multas para quienes cometan delitos cibernéticos. | Atacantes y responsables de delitos informáticos en territorio chileno. | Directamente aplicable al ataque de Rhysida contra el EMCO chileno. |
| **NIST Cybersecurity Framework (EEUU)** | Buenas prácticas internacionales para gestión de riesgos cibernéticos y respuesta a incidentes. | No impone sanciones legales, pero orienta al cumplimiento de estándares. | Organizaciones y equipos de seguridad que gestionan riesgos tecnológicos. | Aplicable como guía para mejorar protección, detección y respuesta del EMCO. |
| **Directiva NIS2 (Unión Europea)** | Ciberseguridad de operadores de servicios esenciales en la UE y gestión de riesgos entre entidades críticas. | Multas administrativas y medidas correctivas en caso de incumplimiento. | Entidades críticas y proveedores de servicios esenciales en la UE. | Referencia internacional útil, aunque no es directamente obligatoria en Chile. |

## 05 Responsabilidades legales

## Grupo Rhysida
- **Responsabilidad penal**: por los delitos tipificados en la Ley 21.459 (acceso indebido, interceptación y daño informático). La norma evidencia responsabilidad penal del atacante.
- **Responsabilidad civil**: por los daños y perjuicios derivados de la filtración y posible exposición de datos personales, que pueden generar reclamos de indemnización.

## Estado Mayor Conjunto (EMCO)
- **Responsabilidad administrativa**: por deficiencias en la gestión de seguridad informática e inteligencia estatal, que incumplen normas internas de protección de sistemas y la Ley 19.974.
- **Responsabilidad civil**: por la falta de medidas adecuadas para resguardar datos personales y la información confidencial de funcionarios, lo que puede implicar obligaciones de reparación.

## Funcionarios a cargo de la seguridad informática
- **Responsabilidad administrativa**: por omisión o negligencia en la implementación de controles, ejercicios de monitoreo y respuesta a incidentes.
- **Responsabilidad civil**: por daño moral o material a los titulares afectados por la filtración de datos personales, especialmente si no se cumplieron obligaciones de la Ley 19.628.

## 06 Tratamiento de datos personales

El análisis del hackeo al EMCO Chile 2023 se realiza según la Ley 19.628 de Chile, distinguiendo tipos de datos y derechos ARCO afectados.

## Tipos de datos comprometidos
- **Datos de identidad de funcionarios** (personales): incluye nombres, cargos, correos institucionales y documentos de identificación.
- **Información médica o disciplinaria** (sensibles): incluye antecedentes de salud, evaluaciones médicas y registros disciplinarios que requieren protección reforzada.
- **Comunicaciones internas** (personales): incluye mensajes, correos y notas internas que contienen información personal y profesional.

## Distinción personal vs sensible
- Los datos de identidad y las comunicaciones internas son datos personales, ya que identifican directamente a una persona.
- La información médica o disciplinaria es sensible y merece un nivel de protección mayor según la Ley 19.628.

## Derechos ARCO afectados
- **Acceso**: los titulares tienen derecho a conocer qué datos personales fueron recopilados, almacenados o filtrados. En este caso, los funcionarios afectados deben poder acceder a la información comprometida.
- **Rectificación**: los afectados pueden exigir la corrección de datos inexactos o erróneos entre los registros filtrados. Esto es relevante si la brecha expuso datos incompletos o mal clasificados.
- **Cancelación**: los titulares pueden solicitar la eliminación de datos que no sean necesarios o que hayan sido tratados ilícitamente. La filtración en el EMCO hace necesario evaluar solicitudes de cancelación ante el tratamiento indebido.

La Ley 19.628 es la norma chilena que rige estos derechos y obliga a proteger los datos personales en el contexto estatal.

## 07 Conclusiones y recomendaciones

El hackeo al EMCO Chile 2023 muestra la urgencia de fortalecer los controles de seguridad en entidades estatales y de inteligencia. Las recomendaciones concretas deben enfocarse en proteger los activos críticos, reducir la superficie de ataque y mejorar la capacidad de respuesta.

## Recomendaciones

- **Cifrado de datos sensibles**: aplicar cifrado en reposo y en tránsito para proteger archivos militares, datos personales y comunicaciones internas.
- **Autenticación multifactor**: exigir MFA en accesos a sistemas críticos del EMCO para elevar la barrera contra el uso de credenciales robadas.
- **Auditorías periódicas**: realizar revisiones constantes de seguridad, pruebas de penetración y monitoreo de accesos en los sistemas del EMCO.
- **Plan de respuesta a incidentes**: desarrollar y probar un plan claro de detección, contención, comunicación y recuperación ante ciberataques.

## 08 Bitácora de uso de IA

Este documento registra la interacción con IA durante el análisis del caso EMCO Chile 2023.

| Sección | Prompt utilizado | Herramienta | Qué se aceptó | Qué se corrigió |
| --- | --- | --- | --- | --- |
| Resumen | Genera un resumen ejecutivo del hackeo al EMCO Chile 2023 con datos clave. | IA asistente | Estructura clara del incidente. | Se ajustó el foco a la filtración de datos personales y al alcance militar. |
| Marco normativo | Lista las leyes y normas aplicables al caso EMCO Chile 2023. | IA asistente | Identificación de normas nacionales e internacionales. | Se incluyó Ley 19.974 y se justificó la aplicabilidad de NIST. |
| Datos personales | Describe los tipos de datos comprometidos y los derechos ARCO afectados. | IA asistente | Clasificación entre datos personales y sensibles. | Se enfatizó el daño a derechos de acceso, rectificación y cancelación. |
