# Prompt engineering para lotes AdeA

Empieza por el resultado del lote, su límite y la forma de verificarlo. En modo guiado cada bloque explica qué poner y ofrece un ejemplo. Puedes dejar los campos que no aportan vacíos. En modo profesional redacta un encargo propio, ordena bloques por decisión, agrega ejemplos al final y usa variables como `{{lote}}`, definidas mediante `lote=MIG-001`. El modo continuidad usa valores importados y redactados del estado y el checkpoint.

## Ejemplo sintético

> Caracteriza BuscarCreditos de MIG-001. Usa solo el Java sanitizado que indique el lote y no edites archivos. Entrega contrato, tres casos y referencias por símbolo y commit. Si no puedes ejecutar la prueba de referencia, registra NOT_RUN y explica qué evidencia falta.

Reemplaza un objetivo ambiguo como «migra todo» por un flujo y una acción. Pide resultados observables con esperado, observado y estado, y define la condición de parada. Separa una hipótesis de un requisito. Un prompt que solicita evidencia debe orientar a encontrarla en su fuente, no a fabricarla.

La vista previa XML escapa los valores de cada bloque. Si activas la skill, el comando de Claude Code precede al cuerpo en cualquier formato. Desactiva la skill en el editor cuando necesites copiar solo el documento XML. La comparación A/B se calcula en memoria por líneas. Para mover plantillas entre equipos, exporta el JSON sanitizado. La opción de guardar en navegador es voluntaria y tiene un botón de borrado.

La revisión local señala objetivos ambiguos, marcadores, falta de validación, alcance, contradicciones y patrones sensibles. Es heurística. No verifica seguridad ni sustituye la revisión humana. Los límites AdeA se incluyen aun en el modo libre. La biblioteca histórica conserva los cuatro textos originales como referencia sin edición. La biblioteca de escenarios V3 vive en workspace/content.json.

[Prácticas oficiales de prompting](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview) · [Prompting en AI Fluency](https://academy.claude.com/courses/ai-fluency-framework-foundations/effective-prompting-techniques).
