# React: Von den Grundlagen bis zu echten Projekten – Codelistings

[English](README.md) | [日本語](README.ja.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | Deutsch | [Español](README.es.md)

## Über dieses Buch

*React: From Basics to Real-World Projects* ist ein vollständiger, moderner Leitfaden für die Frontend-Entwicklung auf Basis von React 19 + TypeScript. Vom allerersten Code an begleitet es dich bis zum eigenständigen Ausliefern unternehmensreifer Frontend-Projekte. Der Technologie-Stack ist durchgängig auf React 19.x + TypeScript 5.x festgelegt: React Router 7 für das Routing, eine ausführliche Behandlung von Context + Zustand für das Zustandsmanagement, Tailwind CSS 4 für das Styling, Vite für den Build und Vitest + React Testing Library für Tests – dazu die vollständige Abdeckung der neuen Funktionen von React 19, einschließlich Server Components, Actions, der `use`-API und des React Compiler.

Die 42 Kapitel entfalten sich entlang vier Lernbögen. Der Grundlagen-Bogen baut das komponentenbasierte Denkmodell „UI = f(state)“ auf. Der Fortgeschrittenen-Bogen behandelt die Kern-Hooks ausführlich (einschließlich Wasserscheiden-Themen wie der useEffect-Closure-Falle) und die TypeScript-Integration. Der Bogen „umfassende Fähigkeiten“ widmet sich Routing, der Auswahl des Zustandsmanagements, Error Boundaries, Leistungsoptimierung und Komponententests. Der Projekt-Bogen liefert zwei unternehmensreife Projekte von Anfang bis Ende – ein Laborverwaltungssystem für das Bauingenieurwesen und eine mandantenfähige SaaS-Identitätsplattform für mehrere Anwendungen. Jedes Kapitel erzeugt lauffähige Ergebnisse, und jede Technologieentscheidung wird begleitet von einer Erörterung, wann sie passt und welche Kompromisse sie mit sich bringt.

Wenn du grundlegende HTML/CSS-Kenntnisse und etwas JavaScript mitbringst und React systematisch meistern willst, bis du eigenständig unternehmensreife Projekte liefern kannst, ist dieses Buch für dich: Stellensuchende, die in die Frontend-Arbeit einsteigen oder gerade gewechselt sind, Ingenieure, die beruflich mit React beginnen sollen, Entwickler auf Codebasen mit React 18 oder älter, die auf React 19 umsteigen wollen, sowie unabhängige Entwickler oder kleine Teams, die die gesamte Pipeline von der Entwicklung bis zum Deployment allein bewältigen müssen.

## Highlights

**Erstens: Entscheidungsrahmen statt Rezepte.** Für jede Technologieentscheidung – useState / useReducer / Zustand, CSR / SSR / RSC, Styling- und Testansätze – gibt das Buch dir ausdrückliche Kriterien für „wann einsetzen und warum“, sodass du nach der Lektüre deine eigenen Entscheidungen bei jeder Auswahl begründen kannst, statt Best Practices auswendig zu lernen.

**Zweitens: Lernen durch Gegenbeispiele.** Jedes Grundlagenkapitel enthält Gegenbeispiele: Zuerst wird falscher Code gezeigt und ausgeführt, um das Scheitern vorzuführen, dann werden die entscheidenden Zeilen kommentiert, um genau zu erklären, warum er falsch ist, und schließlich wird die korrekte Version vorgestellt – so entsteht ein technisches Gespür, bevor du in die Falle tappst.

**Drittens: TypeScript First.** Ab Kapitel 4 trägt der Code TypeScript-Typannotationen, und Kapitel 16 behandelt das vollständige Typsystem – generische Komponenten, den `satisfies`-Operator und mehr. Typgesteuertes Denken zieht sich durch das gesamte Buch, statt als anhangartige Ergänzung aufzutauchen.

**Viertens: zwei unternehmensreife Abschlussprojekte.** Die beiden Fallstudien in Teil 4 stehen realen Arbeitsaufträgen in nichts nach – das Laborverwaltungssystem umfasst eine Inspektions-Workflow-Engine und die Auslieferung von Tests, während die mandantenfähige SaaS-Identitätsplattform für mehrere Anwendungen Mandantenfähigkeit, RBAC und SSO abdeckt. Wenn du fertig bist, hast du zwei Portfolio-Stücke für deinen Lebenslauf.

## Beispiel-Repositories

| Repository | Beschreibung |
| :--- | :--- |
| [lab-management-system-react](https://github.com/zcqiand/lab-management-system-react) @ v0.3.29-20260924 | Ein Projekt mit React 19.2 + TypeScript 5.7 + Vite 8.2, React Router 7.9 für das Routing, React Query 5 + Context für das Zustandsmanagement, einer von orval generierten axios-Client-Datenschicht (OpenAPI), einer shadcn/ui + Tailwind 4 UI mit semantischen Tokens, Vitest 4 + RTL-Tests und einer einzigen umgebungsgesteuerten Backend-URL |
| [saas-identity-platform-react](https://github.com/zcqiand/saas-identity-platform-react) @ v0.3.44-20260925 | Ein Projekt mit React 19 + TypeScript 5.7 + Vite 6, React Router 7 für das Routing, React Query 5 + Context für das Zustandsmanagement, einer von orval generierten axios-Client-Datenschicht (OpenAPI), einer shadcn/ui + Tailwind 4 UI mit semantischen Tokens, Vitest 2.1 + RTL-Tests und MSW 2.7 für API-Mocking |

> Die begleitenden Beispiel-Repositories sind eigenständige, lauffähige Projekte mit eingefrorenen Tags, vollständigen Testsuiten und CI – klonen und starten.

## Zu den Codelistings

Alle Codelistings aus dem Buch sind in diesem Verzeichnis gesammelt und entsprechen den mit „Code Listing N-M“ betitelten Blöcken im Manuskript.

### Laufzeitumgebung

```bash
# Die Codelistings in diesem Repository sind .tsx/.ts-Schnipsel und erfordern Node.js 18+ und npm; es wird empfohlen, sie in einem Vite-Projekt auszuführen
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
# Die entsprechenden Listing-Dateien aus src/ dieses Repositorys nach src/ kopieren und dann den Dev-Server starten, um die Ergebnisse zu sehen
npm run dev
```

### Verzeichnisstruktur

```
src/
├── 代码清单1-* … 代码清单41-*   # Kapitel 1-41, insgesamt 357 Listing-Dateien (benannt als „代码清单N-M_ 描述.扩展名“)
└── extracted_code_manifest.json   # Index aller Listings (title/lang/chapter_file/line/extracted_file/source)
```
